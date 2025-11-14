import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";
import {
  CreditCard,
  GraduationCap,
  PiggyBank,
  ChevronRight,
  Target,
  LifeBuoy,
  HandCoins,
  Search,
} from "lucide-react";
import { authClient } from "@/lib/auth";

export default function HomePage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [saveUsername, setSaveUsername] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authClient.signIn.email({
        email: username,
        password,
      });
      navigate("/dashboard");
    } catch (error) {
      console.error("Sign in error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-[#D71E28] text-white shadow-md">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex h-14 items-center justify-between">
            <div className="flex items-center gap-8">
              <Link to="/" className="flex items-center gap-2">
                <img src="/assets/logo.png" alt="Wells Fargo" className="h-8" />
              </Link>
              <nav className="hidden md:flex items-center gap-6 text-sm">
                <Link to="#" className="hover:opacity-80">Personal</Link>
                <Link to="#" className="hover:opacity-80">Small Business</Link>
                <Link to="#" className="hover:opacity-80">Commercial</Link>
                <Link to="#" className="hover:opacity-80">About Wells Fargo</Link>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="text-white hover:bg-[#A51E23]">
                <Search className="h-4 w-4" />
              </Button>
              <Link to="/signup">
                <Button variant="ghost" size="sm" className="text-white hover:bg-[#A51E23]">
                  Enroll
                </Button>
              </Link>
              <span className="text-xs">Customer Service</span>
              <span className="text-xs">ATMs/Locations</span>
              <span className="text-xs">Español</span>
            </div>
          </div>
        </div>
      </header>

      <nav className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex gap-8 py-2 text-sm">
            <Link to="#checking" className="hover:text-[#D71E28]">Checking</Link>
            <Link to="#savings" className="hover:text-[#D71E28]">Savings & CDs</Link>
            <Link to="#credit-cards" className="hover:text-[#D71E28]">Credit Cards</Link>
            <Link to="#home-loans" className="hover:text-[#D71E28]">Home Loans</Link>
            <Link to="#personal-loans" className="hover:text-[#D71E28]">Personal Loans</Link>
            <Link to="#auto-loans" className="hover:text-[#D71E28]">Auto Loans</Link>
            <Link to="#premier" className="hover:text-[#D71E28]">Premier</Link>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-[350px,1fr]">
          <div className="space-y-4">
            <Card className="p-6">
              <h2 className="mb-4 text-2xl font-semibold">Good afternoon</h2>
              <p className="mb-6 text-sm text-muted-foreground">Sign on to your account</p>
              <form onSubmit={handleSignIn} className="space-y-4">
                <div>
                  <Label htmlFor="username">Username</Label>
                  <Input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                    <Link to="#" className="text-xs text-[#D71E28] hover:underline">
                      Show
                    </Link>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="save-username"
                    checked={saveUsername}
                    onCheckedChange={(checked) => setSaveUsername(checked as boolean)}
                  />
                  <Label htmlFor="save-username" className="text-sm">
                    Save username
                  </Label>
                </div>
                <Button
                  type="submit"
                  className="w-full bg-[#FFCD41] text-black hover:bg-[#e6b937]"
                  disabled={loading}
                >
                  {loading ? "Signing in..." : "Sign On"}
                </Button>
              </form>
              <div className="mt-4 space-y-2 text-xs text-muted-foreground">
                <p>Forgot password or username?</p>
                <p>Privacy, Cookies, and Legal</p>
                <p>Security Center</p>
              </div>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="overflow-hidden bg-gradient-to-r from-pink-50 to-white p-8">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="mb-2 text-sm text-muted-foreground">Enjoy</p>
                  <h1 className="mb-4 text-5xl font-bold text-[#D71E28]">$325</h1>
                  <h2 className="mb-4 text-2xl font-semibold">checking bonus on us</h2>
                  <p className="mb-4 text-sm text-muted-foreground">
                    New customers open an eligible checking account with qualifying direct deposits
                  </p>
                  <Button className="bg-white text-[#D71E28] hover:bg-gray-100">
                    Get started <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
                <img
                  src="/assets/hero-banner.png"
                  alt="Checking bonus"
                  className="h-auto max-w-xs"
                />
              </div>
            </Card>

            <div className="grid gap-6 md:grid-cols-3">
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-pink-100">
                  <CreditCard className="h-6 w-6 text-[#D71E28]" />
                </div>
                <h3 className="mb-2 font-semibold">Earn 20,000 bonus points</h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  Plus, earn 25 points on every $1 spent when you activate your new Active Cash® Card rewards with Bilt®
                </p>
                <Link to="#" className="text-sm text-[#D71E28] hover:underline flex items-center">
                  Learn more <ChevronRight className="ml-1 h-3 w-3" />
                </Link>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                  <GraduationCap className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="mb-2 font-semibold">New customer? Say hello to a $325 bonus</h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  Open a Clear Access Banking® account with qualifying direct deposits
                </p>
                <Link to="#" className="text-sm text-[#D71E28] hover:underline flex items-center">
                  See offer details <ChevronRight className="ml-1 h-3 w-3" />
                </Link>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                  <PiggyBank className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="mb-2 font-semibold">Open a savings account</h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  Explore our savings accounts and find the right fit for your goals
                </p>
                <Link to="#" className="text-sm text-[#D71E28] hover:underline flex items-center">
                  Get started <ChevronRight className="ml-1 h-3 w-3" />
                </Link>
              </Card>
            </div>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="mb-2 font-semibold">Interest rates today</h3>
                  <div className="space-y-1 text-sm">
                    <p>Savings: 0.01% APY</p>
                    <p>CDs: 4.00% - 4.75% APY</p>
                  </div>
                </div>
                <Link to="#" className="text-sm text-[#D71E28] hover:underline flex items-center">
                  Check rates <ChevronRight className="ml-1 h-3 w-3" />
                </Link>
              </div>
            </Card>

            <div className="relative overflow-hidden rounded-lg bg-gradient-to-r from-orange-50 to-blue-50 p-8">
              <img
                src="/assets/credit-card-icon.png"
                alt="Credit card"
                className="absolute right-0 top-0 h-full object-cover opacity-20"
              />
              <div className="relative">
                <h2 className="mb-4 text-3xl font-bold">
                  Earn up to 60,000 bonus points
                </h2>
                <p className="mb-4 text-muted-foreground">
                  on qualifying purchases. Terms apply.
                </p>
                <Button className="bg-[#D71E28] hover:bg-[#A51E23]">
                  Learn more
                </Button>
              </div>
            </div>

            <div>
              <h2 className="mb-6 text-2xl font-semibold">Financial guidance and support</h2>
              <div className="grid gap-6 md:grid-cols-3">
                <Card className="overflow-hidden">
                  <img
                    src="/assets/financial-goals.png"
                    alt="Financial goals"
                    className="h-48 w-full object-cover"
                  />
                  <div className="p-6">
                    <h3 className="mb-2 font-semibold">Your Money, Your Goals, Your Future.</h3>
                    <p className="mb-4 text-sm text-muted-foreground">
                      Setting financial goals is powerful. First step you can take today
                    </p>
                    <Link to="#" className="text-sm text-[#D71E28] hover:underline flex items-center">
                      Get started <ChevronRight className="ml-1 h-3 w-3" />
                    </Link>
                  </div>
                </Card>

                <Card className="overflow-hidden">
                  <div className="flex h-48 items-center justify-center bg-gray-100">
                    <LifeBuoy className="h-16 w-16 text-gray-400" />
                  </div>
                  <div className="p-6">
                    <h3 className="mb-2 font-semibold">Move your goals forward</h3>
                    <p className="mb-4 text-sm text-muted-foreground">
                      Take the next step with LifeSync®
                    </p>
                    <Link to="#" className="text-sm text-[#D71E28] hover:underline flex items-center">
                      Get started <ChevronRight className="ml-1 h-3 w-3" />
                    </Link>
                  </div>
                </Card>

                <Card className="overflow-hidden">
                  <img
                    src="/assets/borrowing-money.png"
                    alt="Borrowing options"
                    className="h-48 w-full object-cover"
                  />
                  <div className="p-6">
                    <h3 className="mb-2 font-semibold">Explore your borrowing options</h3>
                    <p className="mb-4 text-sm text-muted-foreground">
                      Find solutions for you and your financial needs, before you borrow
                    </p>
                    <Link to="#" className="text-sm text-[#D71E28] hover:underline flex items-center">
                      Take the first step <ChevronRight className="ml-1 h-3 w-3" />
                    </Link>
                  </div>
                </Card>
              </div>
            </div>

            <div className="rounded-lg bg-gray-900 p-8 text-white">
              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <h2 className="mb-4 text-2xl font-bold">Need help? Ask Fargo®</h2>
                  <p className="mb-4 text-gray-300">
                    Fargo gives you valuable insights like a summary of your spending by category,
                    cashflow and across accounts. Find it only in the Wells Fargo Mobile® app.
                  </p>
                  <div className="flex gap-4">
                    <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                      App Store
                    </Button>
                    <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                      Google Play
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <div className="relative h-64 w-48 rounded-3xl border-4 border-white bg-white p-4 shadow-xl">
                    <div className="space-y-4">
                      <div className="text-sm font-semibold text-black">Fargo</div>
                      <div className="h-32 rounded-lg bg-gradient-to-br from-pink-200 to-purple-200"></div>
                      <div className="space-y-2 text-xs text-black">
                        <p className="font-semibold">Here are insights into your spending</p>
                        <div className="h-16 rounded bg-gray-100"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="mb-4 text-2xl font-semibold">Serving our customers and communities</h2>
              <p className="mb-6 text-muted-foreground">
                It doesn't happen with one transaction, in one day on the job, or in one quarter. It's earned relationship
                by relationship.
              </p>
              <div className="grid gap-6 md:grid-cols-2">
                <Card className="overflow-hidden">
                  <img
                    src="/assets/volunteers.png"
                    alt="Community volunteers"
                    className="h-64 w-full object-cover"
                  />
                  <div className="p-6">
                    <h3 className="mb-2 font-semibold">Who we are</h3>
                    <p className="mb-4 text-sm text-muted-foreground">
                      Serving our customers and communities through inclusion, economic empowerment, and
                      sustainability.
                    </p>
                    <Link to="#" className="text-sm text-[#D71E28] hover:underline flex items-center">
                      About Wells Fargo <ChevronRight className="ml-1 h-3 w-3" />
                    </Link>
                  </div>
                </Card>

                <Card className="overflow-hidden">
                  <img
                    src="/assets/greenhouse.png"
                    alt="Sustainability"
                    className="h-64 w-full object-cover"
                  />
                  <div className="p-6">
                    <h3 className="mb-2 font-semibold">Why we're committed to communities</h3>
                    <p className="mb-4 text-sm text-muted-foreground">
                      Wells Fargo is committed to helping customers and neighborhoods across the country thrive.
                    </p>
                    <Link to="#" className="text-sm text-[#D71E28] hover:underline flex items-center">
                      Wells Fargo Stories <ChevronRight className="ml-1 h-3 w-3" />
                    </Link>
                  </div>
                </Card>
              </div>
            </div>

            <div className="rounded-lg border bg-gray-50 p-6">
              <h3 className="mb-4 font-semibold">How can we help?</h3>
              <div className="grid gap-4 md:grid-cols-3 text-sm">
                <Link to="#" className="flex items-center gap-2 text-[#D71E28] hover:underline">
                  <Target className="h-4 w-4" />
                  Find a location
                </Link>
                <Link to="#" className="flex items-center gap-2 text-[#D71E28] hover:underline">
                  <HandCoins className="h-4 w-4" />
                  Make an appointment
                </Link>
                <Link to="#" className="flex items-center gap-2 text-[#D71E28] hover:underline">
                  <Search className="h-4 w-4" />
                  Quick help
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="border-t bg-gray-50 py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-8 md:grid-cols-4 lg:grid-cols-6">
            <div>
              <h4 className="mb-4 font-semibold">Banking</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="#" className="hover:text-[#D71E28]">Checking</Link></li>
                <li><Link to="#" className="hover:text-[#D71E28]">Savings & CDs</Link></li>
                <li><Link to="#" className="hover:text-[#D71E28]">Credit Cards</Link></li>
                <li><Link to="#" className="hover:text-[#D71E28]">Debit Cards</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Loans</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="#" className="hover:text-[#D71E28]">Home Loans</Link></li>
                <li><Link to="#" className="hover:text-[#D71E28]">Personal Loans</Link></li>
                <li><Link to="#" className="hover:text-[#D71E28]">Auto Loans</Link></li>
                <li><Link to="#" className="hover:text-[#D71E28]">Student Loans</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Investing</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="#" className="hover:text-[#D71E28]">Investment Options</Link></li>
                <li><Link to="#" className="hover:text-[#D71E28]">Retirement Planning</Link></li>
                <li><Link to="#" className="hover:text-[#D71E28]">529 Plans</Link></li>
                <li><Link to="#" className="hover:text-[#D71E28]">IRAs</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Security</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="#" className="hover:text-[#D71E28]">Security Center</Link></li>
                <li><Link to="#" className="hover:text-[#D71E28]">Privacy & Security</Link></li>
                <li><Link to="#" className="hover:text-[#D71E28]">Report Fraud</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">About Us</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="#" className="hover:text-[#D71E28]">About Wells Fargo</Link></li>
                <li><Link to="#" className="hover:text-[#D71E28]">Careers</Link></li>
                <li><Link to="#" className="hover:text-[#D71E28]">Diversity & Inclusion</Link></li>
                <li><Link to="#" className="hover:text-[#D71E28]">Community Impact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="#" className="hover:text-[#D71E28]">Contact Us</Link></li>
                <li><Link to="#" className="hover:text-[#D71E28]">Help Center</Link></li>
                <li><Link to="#" className="hover:text-[#D71E28]">Locations</Link></li>
                <li><Link to="#" className="hover:text-[#D71E28]">ATMs</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t pt-8 text-center text-xs text-muted-foreground">
            <p>&copy; 2024 Wells Fargo Bank, N.A. All rights reserved. NMLSR ID 399801</p>
            <div className="mt-4 flex justify-center gap-4">
              <Link to="/privacy" className="hover:text-[#D71E28]">Privacy, Cookies, Security & Legal</Link>
              <span>|</span>
              <Link to="#" className="hover:text-[#D71E28]">Notice of Data Collection</Link>
              <span>|</span>
              <Link to="#" className="hover:text-[#D71E28]">Report Fraud</Link>
              <span>|</span>
              <Link to="#" className="hover:text-[#D71E28]">Sitemap</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
