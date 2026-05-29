import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Download,
  CalendarDays,
  TrendingUp,
  TrendingDown,
  ArrowUpDown,
  Search,
  BarChart3,
  PieChart,
  Banknote,
  Percent,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { cn } from "@/lib/utils";
import { mockTransactions } from "@/mock/data";
import type { Transaction } from "@/types";

const statuses = ["all", "success", "pending", "failed"];
const services = ["all", "Recharge", "DTH", "Fastag", "Electricity", "Water", "Insurance", "BBPS", "AEPS"];

export default function ReportsPage() {
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [serviceFilter, setServiceFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 10;

  const filtered = useMemo(() => {
    return mockTransactions.filter((tx: Transaction) => {
      if (statusFilter !== "all" && tx.status !== statusFilter) return false;
      if (serviceFilter !== "all" && tx.service !== serviceFilter) return false;
      if (search && !tx.id.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [statusFilter, serviceFilter, search]);

  const totalCredit = useMemo(
    () => filtered.filter((t: Transaction) => t.amount > 0).reduce((s: number, t: Transaction) => s + t.amount, 0),
    [filtered]
  );
  const totalDebit = useMemo(
    () => filtered.filter((t: Transaction) => t.amount < 0).reduce((s: number, t: Transaction) => s + Math.abs(t.amount), 0),
    [filtered]
  );
  const netFlow = totalCredit - totalDebit;
  const successCount = filtered.filter((t: Transaction) => t.status === "success").length;
  const failedCount = filtered.filter((t: Transaction) => t.status === "failed").length;
  const successRate = filtered.length ? (successCount / filtered.length) * 100 : 0;

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const metrics = [
    { label: "Total Credit", value: totalCredit, prefix: "₹", icon: Banknote, color: "text-emerald-400", change: "+12.5%" },
    { label: "Total Debit", value: totalDebit, prefix: "₹", icon: TrendingDown, color: "text-red-400", change: "-3.2%" },
    { label: "Net Flow", value: Math.abs(netFlow), prefix: "₹", icon: ArrowUpDown, color: netFlow >= 0 ? "text-emerald-400" : "text-red-400", change: netFlow >= 0 ? "+8.1%" : "-2.4%" },
    { label: "Success Rate", value: successRate, suffix: "%", icon: Percent, color: "text-indigo-400", change: "+1.2%" },
    { label: "Failure Rate", value: 100 - successRate, suffix: "%", icon: PieChart, color: "text-amber-400", change: "-0.8%" },
  ];

  const Sparkline = ({ color }: { color: string }) => (
    <svg className="w-16 h-8" viewBox="0 0 64 32">
      <path
        d="M0 24 L8 20 L16 26 L24 12 L32 18 L40 8 L48 14 L56 4 L64 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className={color}
      />
    </svg>
  );

  return (
    <div className="space-y-6 p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between flex-wrap gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-foreground">Reports</h1>
          <p className="text-muted-foreground mt-1">Transaction reports and analytics</p>
        </div>
        <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/20">
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {metrics.map((metric, i) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="glow-card border-border bg-card shine">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-xs text-muted-foreground">{metric.label}</p>
                  <metric.icon className={cn("h-4 w-4", metric.color)} />
                </div>
                <p className="text-xl font-bold text-card-foreground">
                  {metric.prefix}<AnimatedCounter value={+metric.value.toFixed(0)} />
                  {metric.suffix}
                </p>
                <div className="flex items-center justify-between mt-2">
                  <span className={cn(
                    "text-[10px] font-medium",
                    metric.change.startsWith("+") ? "text-emerald-400" : "text-red-400"
                  )}>
                    {metric.change} vs last month
                  </span>
                  <Sparkline color={metric.color} />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="glow-card border-border bg-card">
        <CardHeader>
          <div className="flex flex-wrap items-center gap-3">
            <CardTitle className="text-card-foreground text-lg">Filters</CardTitle>
            <div className="flex items-center gap-3 flex-wrap ml-auto">
              <div className="relative">
                <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="pl-9 h-9 w-36 bg-muted border-border text-card-foreground text-xs"
                />
              </div>
              <span className="text-muted-foreground">-</span>
              <div className="relative">
                <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="pl-9 h-9 w-36 bg-muted border-border text-card-foreground text-xs"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
                className="h-9 px-3 bg-muted border border-border text-card-foreground text-xs rounded-lg"
              >
                {statuses.map((s) => (
                  <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                ))}
              </select>

              <select
                value={serviceFilter}
                onChange={(e) => { setServiceFilter(e.target.value); setPage(1); }}
                className="h-9 px-3 bg-muted border border-border text-card-foreground text-xs rounded-lg"
              >
                {services.map((s) => (
                  <option key={s} value={s}>{s === "all" ? "All Services" : s}</option>
                ))}
              </select>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search ID..."
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                  className="pl-9 h-9 w-44 bg-muted border-border text-card-foreground placeholder:text-muted-foreground text-xs"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-3 text-muted-foreground font-medium text-xs uppercase tracking-wider">ID</th>
                  <th className="text-left py-3 px-3 text-muted-foreground font-medium text-xs uppercase tracking-wider">Date</th>
                  <th className="text-left py-3 px-3 text-muted-foreground font-medium text-xs uppercase tracking-wider">Service</th>
                  <th className="text-right py-3 px-3 text-muted-foreground font-medium text-xs uppercase tracking-wider">Amount</th>
                  <th className="text-right py-3 px-3 text-muted-foreground font-medium text-xs uppercase tracking-wider">Commission</th>
                  <th className="text-center py-3 px-3 text-muted-foreground font-medium text-xs uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((tx: Transaction, i: number) => (
                  <motion.tr
                    key={tx.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.02 }}
                    className="border-b border-border/50 hover:bg-muted/50 transition-colors cursor-pointer"
                  >
                    <td className="py-3 px-3 text-card-foreground font-mono text-xs">{tx.id}</td>
                    <td className="py-3 px-3 text-muted-foreground text-xs">{tx.date}</td>
                    <td className="py-3 px-3">
                      <Badge variant="outline" className="text-[10px] text-card-foreground border-border bg-muted/50">
                        {tx.service}
                      </Badge>
                    </td>
                    <td className={cn(
                      "py-3 px-3 text-right font-medium text-xs",
                      tx.amount > 0 ? "text-emerald-400" : "text-red-400"
                    )}>
                      {tx.amount > 0 ? "+" : ""}₹{tx.amount.toLocaleString()}
                    </td>
                    <td className="py-3 px-3 text-right text-emerald-400 text-xs font-medium">
                      ₹{(tx.amount * 0.02).toFixed(0)}
                    </td>
                    <td className="py-3 px-3 text-center">
                      <Badge
                        variant="outline"
                        className={cn(
                          "text-[10px]",
                          tx.status === "success"
                            ? "text-emerald-500 border-emerald-500/30 bg-emerald-500/10"
                            : tx.status === "pending"
                            ? "text-amber-500 border-amber-500/30 bg-amber-500/10"
                            : "text-red-500 border-red-500/30 bg-red-500/10"
                        )}
                      >
                        <span className={cn(
                          "h-1.5 w-1.5 rounded-full mr-1.5 inline-block",
                          tx.status === "success" ? "bg-emerald-500" : tx.status === "pending" ? "bg-amber-500" : "bg-red-500"
                        )} />
                        {tx.status}
                      </Badge>
                    </td>
                  </motion.tr>
                ))}
                {paginated.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-8 text-muted-foreground">No reports found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground">Page {page} of {totalPages} ({filtered.length} total)</p>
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
    </div>
  );
}
