import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import { authClient } from "@/lib/auth";
import {
  ArrowLeftRight,
  FileText,
  Smartphone,
  CreditCard,
  DollarSign,
  TrendingUp,
  Search,
  Bell,
  Settings,
  LogOut,
} from "lucide-react";

export default function DashboardPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const checkAuth = async () => {
      const session = await authClient.getSession();
      if (!session) {
        navigate("/");
      } else {
        setUser(session.user);
      }
    };
    checkAuth();
  }, [navigate]);

  const { data: accountsData } = useQuery({
    queryKey: ["accounts"],
    queryFn: async () => {
      const response = await apiClient.api.banking.accounts.$get();
      return response.json();
    },
  });

  const { data: transactionsData } = useQuery({
    queryKey: ["transactions"],
    queryFn: async () => {
      const response = await apiClient.api.banking.transactions.$get();
      return response.json();
    },
  });

  const handleSignOut = async () => {
    await authClient.signOut();
    navigate("/");
  };

  const accounts = accountsData?.accounts || [];
  const transactions = transactionsData?.transactions || [];

  const totalBalance = accounts.reduce((sum, acc) => sum + (acc.balance || 0), 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-50 bg-[#D71E28] text-white shadow-md">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex h-14 items-center justify-between">
            <div className="flex items-center gap-8">
              <Link to="/" className="flex items-center gap-2">
                <img src="/assets/logo.png" alt="Wells Fargo" className="h-8" />
              </Link>
              <nav className="hidden md:flex items-center gap-6 text-sm">
                <Link to="/dashboard" className="hover:opacity-80 font-semibold">Accounts</Link>
                <Link to="/transfers" className="hover:opacity-80">Transfer & Pay</Link>
                <Link to="#" className="hover:opacity-80">Investing</Link>
                <Link to="#" className="hover:opacity-80">Services</Link>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="text-white hover:bg-[#A51E23]">
                <Search className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:bg-[#A51E23]">
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:bg-[#A51E23]" onClick={handleSignOut}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Good afternoon{user?.name && `, ${user.name}`}</h1>
          <p className="text-muted-foreground">Here's your financial overview</p>
        </div>

        <div className="grid gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <h3 className="text-sm text-muted-foreground mb-1">Total Balance</h3>
            <p className="text-2xl font-bold">${totalBalance.toFixed(2)}</p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate("/transfers")}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <ArrowLeftRight className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <h3 className="text-sm text-muted-foreground mb-1">Transfer Money</h3>
            <p className="text-sm">Move money between accounts</p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate("/bill-pay")}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100">
                <FileText className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
            <h3 className="text-sm text-muted-foreground mb-1">Pay Bills</h3>
            <p className="text-sm">Manage your bill payments</p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-center justify-between mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100">
                <Smartphone className="h-6 w-6 text-purple-600" />
              </div>
            </div>
            <h3 className="text-sm text-muted-foreground mb-1">Mobile Deposit</h3>
            <p className="text-sm">Deposit checks instantly</p>
          </Card>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">Your Accounts</h2>
                <Link to="/accounts" className="text-sm text-[#D71E28] hover:underline">
                  View all
                </Link>
              </div>
              <div className="space-y-4">
                {accounts.length === 0 ? (
                  <Card className="p-8 text-center">
                    <CreditCard className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-semibold mb-2">No accounts yet</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Get started by creating your first account
                    </p>
                    <Button onClick={() => navigate("/accounts")} className="bg-[#D71E28] hover:bg-[#A51E23]">
                      Create Account
                    </Button>
                  </Card>
                ) : (
                  accounts.map((account) => (
                    <Card key={account.id} className="p-6 hover:shadow-lg transition-shadow">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <CreditCard className="h-5 w-5 text-muted-foreground" />
                            <h3 className="font-semibold">{account.accountName}</h3>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {account.accountType.replace('_', ' ').toUpperCase()} ...{account.accountNumber.slice(-4)}
                          </p>
                          <p className="text-2xl font-bold">${account.balance.toFixed(2)}</p>
                          <p className="text-sm text-muted-foreground">
                            Available: ${account.availableBalance.toFixed(2)}
                          </p>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => navigate("/accounts")}>
                          Details
                        </Button>
                      </div>
                    </Card>
                  ))
                )}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">Recent Transactions</h2>
              </div>
              <Card className="overflow-hidden">
                {transactions.length === 0 ? (
                  <div className="p-8 text-center">
                    <TrendingUp className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-semibold mb-2">No transactions yet</h3>
                    <p className="text-sm text-muted-foreground">
                      Your transaction history will appear here
                    </p>
                  </div>
                ) : (
                  <div className="divide-y">
                    {transactions.slice(0, 10).map((transaction) => (
                      <div key={transaction.id} className="p-4 hover:bg-gray-50">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-semibold">{transaction.description}</p>
                            <p className="text-sm text-muted-foreground">
                              {new Date(transaction.postedDate).toLocaleDateString()} • {transaction.category || 'General'}
                            </p>
                          </div>
                          <div className={`text-right ${transaction.amount >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            <p className="font-semibold">
                              {transaction.amount >= 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                            </p>
                            <p className="text-xs text-muted-foreground capitalize">{transaction.status}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => navigate("/transfers")}
                >
                  <ArrowLeftRight className="mr-2 h-4 w-4" />
                  Transfer Money
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => navigate("/bill-pay")}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  Pay Bills
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => navigate("/accounts")}
                >
                  <CreditCard className="mr-2 h-4 w-4" />
                  Manage Accounts
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => navigate("/settings")}
                >
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </Button>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-[#D71E28] to-[#A51E23] text-white">
              <h3 className="font-semibold mb-2">Wells Fargo Mobile</h3>
              <p className="text-sm mb-4 text-white/90">
                Bank on the go with our mobile app. Deposit checks, pay bills, and more.
              </p>
              <Button variant="outline" className="w-full bg-white text-[#D71E28] hover:bg-gray-100">
                Download App
              </Button>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-2">Security Center</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Keep your accounts safe with our security features
              </p>
              <Link to="#" className="text-sm text-[#D71E28] hover:underline">
                Learn more →
              </Link>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
