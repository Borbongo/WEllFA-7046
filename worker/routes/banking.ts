import { Hono } from "hono";
import { z } from "zod";
import { zValidator } from "@hono/zod-validator";
import { authenticatedOnly } from "../middleware/auth";
import type { HonoContext } from "../types";
import { accounts, transactions, transfers, bills } from "../db/schema";
import { eq, desc, and, gte, lte } from "drizzle-orm";

export const bankingRoutes = new Hono<HonoContext>()
  .use("*", authenticatedOnly)

  .get("/accounts", async (c) => {
    const db = c.get("db");
    const user = c.get("user");

    const userAccounts = await db
      .select()
      .from(accounts)
      .where(eq(accounts.userId, user.id))
      .orderBy(desc(accounts.createdAt));

    return c.json({ accounts: userAccounts });
  })

  .post(
    "/accounts",
    zValidator(
      "json",
      z.object({
        accountType: z.enum(["checking", "savings", "credit_card"]),
        accountName: z.string().min(1),
        initialBalance: z.number().default(0),
      })
    ),
    async (c) => {
      const db = c.get("db");
      const user = c.get("user");
      const { accountType, accountName, initialBalance } = c.req.valid("json");

      const accountNumber = `${Math.floor(Math.random() * 900000000) + 100000000}`;

      const [account] = await db
        .insert(accounts)
        .values({
          userId: user.id,
          accountType,
          accountName,
          accountNumber,
          balance: initialBalance,
          availableBalance: initialBalance,
          status: "active",
        })
        .returning();

      if (initialBalance > 0) {
        await db.insert(transactions).values({
          accountId: account.id,
          type: "credit",
          category: "Initial Deposit",
          amount: initialBalance,
          description: "Initial account balance",
          status: "completed",
          postedDate: new Date(),
        });
      }

      return c.json({ account });
    }
  )

  .get("/transactions", async (c) => {
    const db = c.get("db");
    const user = c.get("user");

    const userAccounts = await db
      .select({ id: accounts.id })
      .from(accounts)
      .where(eq(accounts.userId, user.id));

    const accountIds = userAccounts.map((a) => a.id);

    if (accountIds.length === 0) {
      return c.json({ transactions: [] });
    }

    const recentTransactions = await db
      .select()
      .from(transactions)
      .where(
        and(
          eq(transactions.accountId, accountIds[0])
        )
      )
      .orderBy(desc(transactions.postedDate))
      .limit(50);

    return c.json({ transactions: recentTransactions });
  })

  .get("/transactions/:accountId", async (c) => {
    const db = c.get("db");
    const user = c.get("user");
    const accountId = c.req.param("accountId");

    const [account] = await db
      .select()
      .from(accounts)
      .where(and(eq(accounts.id, accountId), eq(accounts.userId, user.id)))
      .limit(1);

    if (!account) {
      return c.json({ error: "Account not found" }, 404);
    }

    const accountTransactions = await db
      .select()
      .from(transactions)
      .where(eq(transactions.accountId, accountId))
      .orderBy(desc(transactions.postedDate))
      .limit(100);

    return c.json({ transactions: accountTransactions });
  })

  .post(
    "/transfers",
    zValidator(
      "json",
      z.object({
        fromAccountId: z.string(),
        toAccountId: z.string(),
        amount: z.number().positive(),
        memo: z.string().optional(),
      })
    ),
    async (c) => {
      const db = c.get("db");
      const user = c.get("user");
      const { fromAccountId, toAccountId, amount, memo } = c.req.valid("json");

      const [fromAccount] = await db
        .select()
        .from(accounts)
        .where(and(eq(accounts.id, fromAccountId), eq(accounts.userId, user.id)))
        .limit(1);

      if (!fromAccount) {
        return c.json({ error: "Source account not found" }, 404);
      }

      if (fromAccount.availableBalance < amount) {
        return c.json({ error: "Insufficient funds" }, 400);
      }

      const [toAccount] = await db
        .select()
        .from(accounts)
        .where(and(eq(accounts.id, toAccountId), eq(accounts.userId, user.id)))
        .limit(1);

      if (!toAccount) {
        return c.json({ error: "Destination account not found" }, 404);
      }

      await db
        .update(accounts)
        .set({
          balance: fromAccount.balance - amount,
          availableBalance: fromAccount.availableBalance - amount,
          updatedAt: new Date(),
        })
        .where(eq(accounts.id, fromAccountId));

      await db
        .update(accounts)
        .set({
          balance: toAccount.balance + amount,
          availableBalance: toAccount.availableBalance + amount,
          updatedAt: new Date(),
        })
        .where(eq(accounts.id, toAccountId));

      const [transfer] = await db
        .insert(transfers)
        .values({
          userId: user.id,
          fromAccountId,
          toAccountId,
          amount,
          memo,
          status: "completed",
          completedDate: new Date(),
        })
        .returning();

      await db.insert(transactions).values([
        {
          accountId: fromAccountId,
          type: "debit",
          category: "Transfer Out",
          amount: -amount,
          description: memo || `Transfer to ${toAccount.accountName}`,
          status: "completed",
          postedDate: new Date(),
        },
        {
          accountId: toAccountId,
          type: "credit",
          category: "Transfer In",
          amount: amount,
          description: memo || `Transfer from ${fromAccount.accountName}`,
          status: "completed",
          postedDate: new Date(),
        },
      ]);

      return c.json({ transfer });
    }
  )

  .get("/bills", async (c) => {
    const db = c.get("db");
    const user = c.get("user");

    const userBills = await db
      .select()
      .from(bills)
      .where(eq(bills.userId, user.id))
      .orderBy(desc(bills.dueDate));

    return c.json({ bills: userBills });
  })

  .post(
    "/bills",
    zValidator(
      "json",
      z.object({
        payeeName: z.string().min(1),
        accountId: z.string(),
        amount: z.number().positive(),
        dueDate: z.string(),
        recurring: z.boolean().default(false),
        frequency: z.enum(["weekly", "monthly", "quarterly", "yearly"]).optional(),
      })
    ),
    async (c) => {
      const db = c.get("db");
      const user = c.get("user");
      const { payeeName, accountId, amount, dueDate, recurring, frequency } = c.req.valid("json");

      const [account] = await db
        .select()
        .from(accounts)
        .where(and(eq(accounts.id, accountId), eq(accounts.userId, user.id)))
        .limit(1);

      if (!account) {
        return c.json({ error: "Account not found" }, 404);
      }

      const [bill] = await db
        .insert(bills)
        .values({
          userId: user.id,
          payeeName,
          accountId,
          amount,
          dueDate: new Date(dueDate),
          status: "pending",
          recurring,
          frequency,
        })
        .returning();

      return c.json({ bill });
    }
  )

  .post(
    "/bills/:billId/pay",
    async (c) => {
      const db = c.get("db");
      const user = c.get("user");
      const billId = c.req.param("billId");

      const [bill] = await db
        .select()
        .from(bills)
        .where(and(eq(bills.id, billId), eq(bills.userId, user.id)))
        .limit(1);

      if (!bill) {
        return c.json({ error: "Bill not found" }, 404);
      }

      const [account] = await db
        .select()
        .from(accounts)
        .where(eq(accounts.id, bill.accountId))
        .limit(1);

      if (!account) {
        return c.json({ error: "Account not found" }, 404);
      }

      if (account.availableBalance < bill.amount) {
        return c.json({ error: "Insufficient funds" }, 400);
      }

      await db
        .update(accounts)
        .set({
          balance: account.balance - bill.amount,
          availableBalance: account.availableBalance - bill.amount,
          updatedAt: new Date(),
        })
        .where(eq(accounts.id, bill.accountId));

      await db
        .update(bills)
        .set({
          status: "paid",
          updatedAt: new Date(),
        })
        .where(eq(bills.id, billId));

      await db.insert(transactions).values({
        accountId: bill.accountId,
        type: "debit",
        category: "Bill Payment",
        amount: -bill.amount,
        description: `Payment to ${bill.payeeName}`,
        merchantName: bill.payeeName,
        status: "completed",
        postedDate: new Date(),
      });

      return c.json({ success: true });
    }
  );
