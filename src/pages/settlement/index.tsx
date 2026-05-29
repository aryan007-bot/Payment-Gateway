import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Download,
  Search,
  Banknote,
  TrendingUp,
  Wallet,
  Percent,
  ArrowUpRight,
  ArrowDownRight,
  PiggyBank,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { cn } from "@/lib/utils";
import { mockSettlements } from "@/mock/data";

export default function SettlementPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 10;

  const settlements = mockSettlements || [
    { id: "STL-001", date: "28 May 2026", amount: 45230, commission: 905, status: "settled", type: "credit", provider: "RAZORPAY" },
    { id: "STL-002", date: "27 May 2026", amount: 32100, commission: 642, status: "settled", type: "credit", provider: "PAYULOG" },
    { id: "STL-003", date: "26 May 2026", amount: 18750, commission: 375, status: "settled", type: "credit", provider: "RAZORPAY" },
    { id: "STL-004", date: "25 May 2026", amount: 56100, commission: 1122, status: "pending", type: "credit", provider: "RAZORPAY" },
    { id: "STL-005", date: "24 May 2026", amount: 2840, commission: 57, status: "settled", type: "debit", provider: "PAYULOG" },
  ];

  const filtered = settlements.filter(
    (s: any) => s.id.toLowerCase().includes(search.toLowerCase()) || s.provider.toLowerCase().includes(search.toLowerCase())
  );

  const totalSettled = useMemo(
    () => filtered.filter((s: any) => s.status === "settled").reduce((sum: number, s: any) => sum + s.amount, 0),
    [filtered]
  );

  const totalCommission = useMemo(
    () => filtered.reduce((sum: number, s: any) => sum + s.commission, 0),
    [filtered]
  );

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const commissionData = [
    { provider: "RAZORPAY", amount: 12450, percentage: 3.5, color: "from-indigo-500 to-purple-500" },
    { provider: "PAYULOG", amount: 8750, percentage: 2.5, color: "from-emerald-500 to-green-500" },
    { provider: "OTHER", amount: 5200, percentage: 1.67, color: "from-amber-500 to-orange-500" },
  ];

  const maxCommission = Math.max(...commissionData.map((c) => c.amount));

  return (
    <div className="space-y-6 p-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-foreground">Settlements</h1>
        <p className="text-muted-foreground mt-1">Track your settlements and commission</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Settled", value: totalSettled, prefix: "₹", icon: Banknote, color: "text-emerald-400", change: "+8.3%" },
          { label: "Total Commission", value: totalCommission, prefix: "₹", icon: Percent, color: "text-indigo-400", change: "+12.1%" },
          { label: "Pending", value: settlements.filter((s: any) => s.status === "pending").length, icon: FileText, color: "text-amber-400", change: "-2" },
          { label: "Earnings Wallet", value: 38750, prefix: "₹", icon: Wallet, color: "text-purple-400", change: "+₹3,250" },
        ].map((metric, i) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="glow-card border-border bg-card shine">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs text-muted-foreground">{metric.label}</p>
                  <metric.icon className={cn("h-5 w-5", metric.color)} />
                </div>
                <p className="text-2xl font-bold text-card-foreground">
                  {metric.prefix}<AnimatedCounter value={metric.value} />
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <ArrowUpRight className={cn("h-3 w-3", metric.change.startsWith("+") ? "text-emerald-400" : "text-red-400")} />
                  <span className={cn("text-[10px] font-medium", metric.change.startsWith("+") ? "text-emerald-400" : "text-red-400")}>
                    {metric.change}
                  </span>
                  <span className="text-[10px] text-muted-foreground ml-1">vs last month</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2"
        >
          <Card className="glow-card border-border bg-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-card-foreground text-lg">Settlement Reports</CardTitle>
                <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/20 text-xs h-9">
                  <Download className="h-3.5 w-3.5 mr-1.5" />
                  Export
                </Button>
              </div>
              <div className="relative mt-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search settlements..."
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                  className="pl-9 h-9 bg-muted border-border text-card-foreground placeholder:text-muted-foreground text-xs"
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-3 text-muted-foreground font-medium text-xs uppercase tracking-wider">ID</th>
                      <th className="text-left py-3 px-3 text-muted-foreground font-medium text-xs uppercase tracking-wider">Date</th>
                      <th className="text-left py-3 px-3 text-muted-foreground font-medium text-xs uppercase tracking-wider">Provider</th>
                      <th className="text-right py-3 px-3 text-muted-foreground font-medium text-xs uppercase tracking-wider">Amount</th>
                      <th className="text-right py-3 px-3 text-muted-foreground font-medium text-xs uppercase tracking-wider">Commission</th>
                      <th className="text-center py-3 px-3 text-muted-foreground font-medium text-xs uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginated.map((stl: any, i: number) => (
                      <motion.tr
                        key={stl.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.03 }}
                        className="border-b border-border/50 hover:bg-muted/50 transition-colors cursor-pointer"
                      >
                        <td className="py-3 px-3 text-xs font-mono text-card-foreground">{stl.id}</td>
                        <td className="py-3 px-3 text-xs text-muted-foreground">{stl.date}</td>
                        <td className="py-3 px-3 text-xs">
                          <Badge variant="outline" className="text-[10px] text-card-foreground border-border bg-muted/50">
                            {stl.provider}
                          </Badge>
                        </td>
                        <td className={cn(
                          "py-3 px-3 text-right text-xs font-medium",
                          stl.type === "credit" ? "text-emerald-400" : "text-red-400"
                        )}>
                          {stl.type === "credit" ? "+" : "-"}₹{stl.amount.toLocaleString()}
                        </td>
                        <td className="py-3 px-3 text-right text-xs text-emerald-400 font-medium">₹{stl.commission.toLocaleString()}</td>
                        <td className="py-3 px-3 text-center">
                          <Badge
                            variant="outline"
                            className={cn(
                              "text-[10px]",
                              stl.status === "settled"
                                ? "text-emerald-500 border-emerald-500/30 bg-emerald-500/10"
                                : "text-amber-500 border-amber-500/30 bg-amber-500/10"
                            )}
                          >
                            <span className={cn(
                              "h-1.5 w-1.5 rounded-full mr-1.5 inline-block",
                              stl.status === "settled" ? "bg-emerald-500" : "bg-amber-500"
                            )} />
                            {stl.status}
                          </Badge>
                        </td>
                      </motion.tr>
                    ))}
                    {paginated.length === 0 && (
                      <tr>
                        <td colSpan={6} className="text-center py-8 text-muted-foreground">No settlements found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground">Page {page} of {totalPages}</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" disabled={page <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="text-muted-foreground border-border hover:bg-muted">Prev</Button>
                    <Button variant="outline" size="sm" disabled={page >= totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      className="text-muted-foreground border-border hover:bg-muted">Next</Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <Card className="glow-card border-border bg-card">
            <CardHeader>
              <CardTitle className="text-card-foreground text-sm flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-indigo-400" />
                Commission Analytics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {commissionData.map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className={cn("h-2.5 w-2.5 rounded-full bg-gradient-to-r", item.color)} />
                      <span className="text-card-foreground">{item.provider}</span>
                    </div>
                    <span className="text-card-foreground font-medium">₹{item.amount.toLocaleString()}</span>
                  </div>
                  <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(item.amount / maxCommission) * 100}%` }}
                      transition={{ delay: i * 0.2, duration: 1.2, ease: "easeOut" }}
                      className={cn("h-full rounded-full bg-gradient-to-r", item.color)}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-muted-foreground">Commission rate: {item.percentage}%</span>
                    <span className="text-muted-foreground">{((item.amount / maxCommission) * 100).toFixed(0)}% of total</span>
                  </div>
                </div>
              ))}

              <div className="pt-3 border-t border-border">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Total Commission</span>
                  <span className="text-card-foreground font-bold text-lg">₹{commissionData.reduce((sum, c) => sum + c.amount, 0).toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glow-card border-border bg-card shine overflow-hidden">
            <CardHeader>
              <CardTitle className="text-card-foreground text-sm flex items-center gap-2">
                <Wallet className="h-4 w-4 text-emerald-400" />
                Earnings Wallet
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3 mb-3">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-green-500/20 flex items-center justify-center">
                  <PiggyBank className="h-6 w-6 text-emerald-400" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-card-foreground">₹<AnimatedCounter value={38750} /></p>
                  <p className="text-sm text-muted-foreground">Available for withdrawal</p>
                </div>
              </div>
              <Button className="w-full h-11 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white shadow-lg shadow-emerald-500/20">
                Withdraw to Bank
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
