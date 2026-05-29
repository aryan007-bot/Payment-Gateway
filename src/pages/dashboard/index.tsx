import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  DollarSign,
  Activity,
  Clock,
  AlertTriangle,
  MessageSquare,
  Search,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Send,
  DownloadCloud,
  Plus,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  Users,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Smartphone,
  CreditCard,
  Receipt,
  Landmark,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { cn } from "@/lib/utils";
import { mockTransactions, staticAnalytics } from "@/mock/data";
import type { Transaction } from "@/types";

const statCards = [
  {
    title: "Total Transactions",
    value: staticAnalytics.totalTransactions,
    icon: Activity,
    color: "from-blue-500 to-cyan-500",
    iconColor: "text-blue-400",
    bg: "bg-blue-500/10",
    trend: +12.5,
    decimals: 0,
  },
  {
    title: "Successful",
    value: staticAnalytics.successTransactions,
    icon: CheckCircle2,
    color: "from-emerald-500 to-green-500",
    iconColor: "text-emerald-400",
    bg: "bg-emerald-500/10",
    trend: +8.3,
    decimals: 0,
  },
  {
    title: "Failed",
    value: staticAnalytics.failedTransactions,
    icon: XCircle,
    color: "from-red-500 to-rose-500",
    iconColor: "text-red-400",
    bg: "bg-red-500/10",
    trend: -2.1,
    decimals: 0,
  },
  {
    title: "Wallet Balance",
    value: staticAnalytics.walletBalance,
    prefix: "\u20B9",
    icon: Wallet,
    color: "from-violet-500 to-purple-500",
    iconColor: "text-violet-400",
    bg: "bg-violet-500/10",
    trend: null,
  },
  {
    title: "Revenue",
    value: staticAnalytics.revenue,
    prefix: "\u20B9",
    icon: DollarSign,
    color: "from-amber-500 to-orange-500",
    iconColor: "text-amber-400",
    bg: "bg-amber-500/10",
    trend: +15.2,
    decimals: 0,
  },
  {
    title: "Today's Volume",
    value: staticAnalytics.todayVolume,
    prefix: "\u20B9",
    icon: BarChart3,
    color: "from-pink-500 to-rose-500",
    iconColor: "text-pink-400",
    bg: "bg-pink-500/10",
    trend: +5.7,
    decimals: 0,
  },
  {
    title: "Pending Requests",
    value: staticAnalytics.pendingRequests,
    icon: Clock,
    color: "from-yellow-500 to-amber-500",
    iconColor: "text-yellow-400",
    bg: "bg-yellow-500/10",
    trend: null,
    decimals: 0,
  },
  {
    title: "Complaints",
    value: staticAnalytics.complaints,
    icon: MessageSquare,
    color: "from-sky-500 to-indigo-500",
    iconColor: "text-sky-400",
    bg: "bg-sky-500/10",
    trend: -1.5,
    decimals: 0,
  },
];

const quickActions = [
  { label: "Add Money", icon: Plus, gradient: "from-indigo-600 to-purple-600", href: "/add-money" },
  { label: "Pay Bills", icon: Receipt, gradient: "from-emerald-600 to-green-600", href: "/bbps" },
  { label: "Send Money", icon: Send, gradient: "from-amber-600 to-orange-600", href: "/wallet-transfer" },
  { label: "AEPS", icon: Smartphone, gradient: "from-cyan-600 to-blue-600", href: "/aeps" },
  { label: "Recharge", icon: RefreshCw, gradient: "from-pink-600 to-rose-600", href: "/recharge" },
  { label: "Download", icon: DownloadCloud, gradient: "from-violet-600 to-indigo-600", href: "/reports" },
];

const PIE_COLORS = ["#10b981", "#ef4444"];

const statusConfig = {
  success: {
    label: "Success",
    variant: "success" as const,
    dot: "bg-emerald-400",
  },
  failed: {
    label: "Failed",
    variant: "destructive" as const,
    dot: "bg-red-400",
  },
  pending: {
    label: "Pending",
    variant: "warning" as const,
    dot: "bg-amber-400",
  },
  refunded: {
    label: "Refunded",
    variant: "info" as const,
    dot: "bg-blue-400",
  },
};

const volumeTrend = staticAnalytics.monthlyData?.map((d) => ({
  date: d.month,
  value: d.volume,
})) || [];
const revenueTrend = staticAnalytics.monthlyData?.map((d) => ({
  date: d.month,
  value: d.revenue,
})) || [];

export default function DashboardPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 5;

  const filtered = useMemo(
    () =>
      mockTransactions.filter(
        (t) =>
          t.id.toLowerCase().includes(search.toLowerCase()) ||
          t.amount.toString().includes(search) ||
          t.service.toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const todayStats = [
    { label: "Transactions Today", value: "47", active: true },
    { label: "Volume Today", value: "\u20B91,28,940", active: true },
    { label: "Success Rate", value: "98.2%", active: true },
    { label: "Active Users", value: "12", active: false },
  ];

  return (
    <div className="space-y-6 p-4 md:p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-slate-400 mt-1">Welcome back, here's your overview</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="text-emerald-400 border-emerald-500/30 bg-emerald-500/10">
            <span className="relative flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            Live
          </Badge>
          <Badge variant="outline" className="text-slate-400 border-slate-700 bg-slate-800/60">
            <CalendarDaysIcon />
            <span className="ml-1.5">{new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
          </Badge>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-3"
      >
        {todayStats.map((stat, i) => (
          <div key={stat.label} className="glass rounded-xl p-3 md:p-4 glow-card">
            <div className="flex items-center gap-2">
              {stat.active && (
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
              )}
              <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">
                {stat.label}
              </span>
            </div>
            <p className="text-lg md:text-xl font-bold text-white mt-1.5">{stat.value}</p>
          </div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
          >
            <div className="glass rounded-xl glow-card hover-card shine h-full">
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-slate-400 font-medium">{stat.title}</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-white">
                        {stat.prefix}
                        <AnimatedCounter value={stat.value} decimals={stat.decimals ?? 2} />
                      </span>
                      {stat.trend !== null && (
                        <span
                          className={cn(
                            "text-xs font-medium flex items-center",
                            stat.trend >= 0 ? "text-emerald-400" : "text-red-400"
                          )}
                        >
                          {stat.trend >= 0 ? (
                            <ArrowUpRight className="h-3 w-3 mr-0.5" />
                          ) : (
                            <ArrowDownRight className="h-3 w-3 mr-0.5" />
                          )}
                          {Math.abs(stat.trend)}%
                        </span>
                      )}
                    </div>
                  </div>
                  <div className={cn("p-3 rounded-xl", stat.bg)}>
                    <stat.icon className={cn("h-5 w-5", stat.iconColor)} />
                  </div>
                </div>
                <div className="mt-4 h-1.5 w-full rounded-full bg-slate-800/60 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${Math.min(100, (stat.value / (staticAnalytics.totalTransactions || 1)) * 100)}%`,
                    }}
                    transition={{ delay: 0.5 + i * 0.04, duration: 1, ease: "easeOut" }}
                    className={cn("h-full rounded-full bg-gradient-to-r", stat.color)}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border border-slate-800/50 bg-slate-900/80 backdrop-blur-sm glow-card">
            <CardHeader>
              <CardTitle className="text-white text-lg flex items-center gap-2">
                <Activity className="h-4 w-4 text-indigo-400" />
                Transaction Volume
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={volumeTrend}>
                  <defs>
                    <linearGradient id="volumeGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="volumeStroke" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="date" stroke="#64748b" tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis stroke="#64748b" tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(15, 23, 42, 0.9)",
                      border: "1px solid #334155",
                      borderRadius: "12px",
                      color: "#f1f5f9",
                      boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                      backdropFilter: "blur(16px)",
                    }}
                    labelStyle={{ color: "#94a3b8", fontWeight: 600 }}
                    itemStyle={{ color: "#f1f5f9" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="url(#volumeStroke)"
                    fill="url(#volumeGrad)"
                    strokeWidth={2.5}
                    dot={false}
                    activeDot={{ r: 6, fill: "#6366f1", stroke: "#1e293b", strokeWidth: 3 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.35 }}
        >
          <Card className="border border-slate-800/50 bg-slate-900/80 backdrop-blur-sm glow-card">
            <CardHeader>
              <CardTitle className="text-white text-lg flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-amber-400" />
                Revenue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueTrend} barGap={4}>
                  <defs>
                    <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f59e0b" stopOpacity={1} />
                      <stop offset="100%" stopColor="#f59e0b" stopOpacity={0.6} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="date" stroke="#64748b" tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis stroke="#64748b" tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(15, 23, 42, 0.9)",
                      border: "1px solid #334155",
                      borderRadius: "12px",
                      color: "#f1f5f9",
                      boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                      backdropFilter: "blur(16px)",
                    }}
                    labelStyle={{ color: "#94a3b8", fontWeight: 600 }}
                    itemStyle={{ color: "#f1f5f9" }}
                  />
                  <Bar
                    dataKey="value"
                    fill="url(#revenueGrad)"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={40}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <Zap className="h-4 w-4 text-amber-400" />
            Quick Actions
          </h2>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {quickActions.map((action, i) => (
            <motion.a
              key={action.label}
              href={action.href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 + i * 0.03 }}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="glass rounded-xl p-4 flex flex-col items-center gap-2 cursor-pointer glow-card hover:border-slate-600/50 transition-all duration-200"
            >
              <div className={cn("h-10 w-10 rounded-xl flex items-center justify-center bg-gradient-to-br", action.gradient)}>
                <action.icon className="h-5 w-5 text-white" />
              </div>
              <span className="text-xs text-slate-300 font-medium text-center leading-tight">{action.label}</span>
            </motion.a>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="border border-slate-800/50 bg-slate-900/80 backdrop-blur-sm glow-card h-full">
            <CardHeader>
              <CardTitle className="text-white text-lg flex items-center gap-2">
                <Activity className="h-4 w-4 text-emerald-400" />
                Success vs Failed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <defs>
                    <filter id="pieGlow">
                      <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                      <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
                    </filter>
                  </defs>
                  <Pie
                    data={[
                      { name: "Success", value: staticAnalytics.successTransactions },
                      { name: "Failed", value: staticAnalytics.failedTransactions },
                    ]}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {PIE_COLORS.map((c, i) => (
                      <Cell key={i} fill={c} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(15, 23, 42, 0.9)",
                      border: "1px solid #334155",
                      borderRadius: "12px",
                      color: "#f1f5f9",
                      backdropFilter: "blur(16px)",
                    }}
                  />
                  <Legend
                    wrapperStyle={{ color: "#94a3b8", paddingTop: 16 }}
                    formatter={(value) => <span className="text-slate-400">{value}</span>}
                    iconType="circle"
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="lg:col-span-2"
        >
          <Card className="border border-slate-800/50 bg-slate-900/80 backdrop-blur-sm glow-card">
            <CardHeader>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <CardTitle className="text-white text-lg flex items-center gap-2">
                  <Receipt className="h-4 w-4 text-indigo-400" />
                  Recent Transactions
                </CardTitle>
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                  <Input
                    placeholder="Search transactions..."
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setPage(1);
                    }}
                    className="pl-9 h-9 bg-slate-800/60 border-slate-700 text-white placeholder:text-slate-500 text-sm focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 transition-all"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto -mx-6">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-800">
                      <th className="text-left py-3 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">ID</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">Date</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">Service</th>
                      <th className="text-right py-3 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">Amount</th>
                      <th className="text-center py-3 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <AnimatePresence mode="popLayout">
                      {paginated.map((tx, i) => (
                        <motion.tr
                          key={tx.id}
                          layout
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ delay: i * 0.03, duration: 0.25 }}
                          className="border-b border-slate-800/50 hover:bg-slate-800/40 transition-colors cursor-pointer group"
                        >
                          <td className="py-3.5 px-4">
                            <span className="text-slate-300 font-mono text-xs">{tx.id}</span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="text-slate-400 text-xs">{tx.date}</span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="text-slate-300 text-xs">{tx.service}</span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <span className="text-white font-semibold text-sm">
                              \u20B9{tx.amount.toLocaleString()}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            <Badge
                              variant={statusConfig[tx.status]?.variant ?? "outline"}
                              className="text-[10px] px-2.5 py-0.5 font-medium"
                            >
                              <span className={cn("h-1.5 w-1.5 rounded-full mr-1.5 inline-block", statusConfig[tx.status]?.dot ?? "bg-slate-400")} />
                              {statusConfig[tx.status]?.label ?? tx.status}
                            </Badge>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                    {paginated.length === 0 && (
                      <tr>
                        <td colSpan={5} className="text-center py-12 text-slate-500">
                          <Search className="h-8 w-8 mx-auto mb-2 opacity-50" />
                          No transactions found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {totalPages > 1 && (
                <div className="flex flex-col sm:flex-row items-center justify-between mt-4 pt-4 border-t border-slate-800 gap-3">
                  <p className="text-xs text-slate-500">
                    Page {page} of {totalPages} &middot; {filtered.length} results
                  </p>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={page <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="text-slate-400 border-slate-700 hover:bg-slate-800 hover:text-white disabled:opacity-30 transition-all"
                    >
                      <ChevronLeft className="h-3.5 w-3.5 mr-1" />
                      Prev
                    </Button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                      <Button
                        key={p}
                        variant={page === p ? "default" : "outline"}
                        size="sm"
                        onClick={() => setPage(p)}
                        className={cn(
                          "h-8 w-8 p-0 text-xs font-medium transition-all",
                          page === p
                            ? "bg-indigo-600 hover:bg-indigo-500 text-white"
                            : "text-slate-400 border-slate-700 hover:bg-slate-800 hover:text-white"
                        )}
                      >
                        {p}
                      </Button>
                    ))}
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={page >= totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      className="text-slate-400 border-slate-700 hover:bg-slate-800 hover:text-white disabled:opacity-30 transition-all"
                    >
                      Next
                      <ChevronRight className="h-3.5 w-3.5 ml-1" />
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

function CalendarDaysIcon() {
  return (
    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}
