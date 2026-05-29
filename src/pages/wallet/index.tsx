import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Wallet,
  Plus,
  Send,
  ArrowDownUp,
  Download,
  Eye,
  EyeOff,
  Banknote,
  CreditCard,
  TrendingUp,
  TrendingDown,
  Sparkles,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { cn } from "@/lib/utils";
import { mockWalletStatement, mockWalletBalance } from "@/mock/data";

interface WalletTx {
  id: string;
  description: string;
  service: string;
  date: string;
  amount: number;
  type: "credit" | "debit";
  status: string;
}

interface WalletStmt {
  month: string;
  year: string;
  total: number;
  growth: number;
}

const quickActions = [
  { label: "Add Money", icon: Plus, path: "/wallet/add-money", color: "from-emerald-500 to-green-500", desc: "Deposit funds" },
  { label: "Transfer", icon: Send, path: "/wallet/wallet-transfer", color: "from-blue-500 to-cyan-500", desc: "Send to user" },
  { label: "Statements", icon: Download, path: "/wallet/statements", color: "from-purple-500 to-violet-500", desc: "View history" },
];

const sparklineHeights = Array.from({ length: 20 }, (_, i) => 20 + ((i * 37 + i * i * 7) % 60));

function BalanceSparkline() {
  return (
    <div className="flex items-end gap-0.5 h-8">
      {sparklineHeights.map((h, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          animate={{ height: `${h}%` }}
          transition={{ delay: i * 0.05, duration: 0.5 }}
          className="w-1 rounded-full bg-indigo-500/30"
        />
      ))}
    </div>
  );
}

function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -top-32 -right-32 w-64 h-64 bg-indigo-500/15 rounded-full blur-3xl"
        animate={{
          x: [0, 20, 0],
          y: [0, -20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-32 -left-32 w-64 h-64 bg-purple-500/15 rounded-full blur-3xl"
        animate={{
          x: [0, -20, 0],
          y: [0, 20, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

const statusConfig = {
  success: {
    icon: CheckCircle2,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    badge: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
  },
  pending: {
    icon: Clock,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    badge: "text-amber-400 border-amber-500/30 bg-amber-500/10",
  },
  failed: {
    icon: XCircle,
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/20",
    badge: "text-red-400 border-red-500/30 bg-red-500/10",
  },
};

export default function WalletPage() {
  const [showBalance, setShowBalance] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string | null>(null);
  const balance = mockWalletBalance?.balance || 124536.78;
  const locked = mockWalletBalance?.locked || 25000;

  const transactions: (WalletTx & { initials: string; avatarBg: string; avatarText: string })[] = (mockWalletStatement?.transactions || []).map((tx: WalletTx) => ({
    ...tx,
    initials: tx.description.split(" ").slice(0, 2).map((w: string) => w[0]).join("").toUpperCase().slice(0, 2),
    avatarBg: tx.type === "credit" ? "from-emerald-500/30 to-green-500/30" : "from-red-500/30 to-rose-500/30",
    avatarText: tx.type === "credit" ? "text-emerald-400" : "text-red-400",
  }));

  const filteredTransactions = useMemo(() => {
    if (!filterStatus) return transactions;
    return transactions.filter((tx) => tx.status === filterStatus);
  }, [transactions, filterStatus]);

  return (
    <div className="space-y-6 p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            Wallet
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
            >
              <Sparkles className="h-5 w-5 text-indigo-400" />
            </motion.div>
          </h1>
          <p className="text-slate-400 mt-1">Manage your wallet and transactions</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowBalance(!showBalance)}
          className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700 text-slate-400 hover:text-white transition-all"
        >
          {showBalance ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
        </motion.button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2"
        >
          <Card className="relative border border-slate-800/50 bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-950 backdrop-blur-xl overflow-hidden shadow-2xl">
            <AnimatedBackground />
            <CardContent className="p-6 relative">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="text-sm text-slate-400 mb-1 flex items-center gap-2">
                    <Wallet className="h-4 w-4 text-indigo-400" />
                    Total Balance
                  </p>
                  <div className="flex items-center gap-3">
                    <h2 className="text-4xl font-bold text-white tracking-tight">
                      {showBalance ? (
                        <motion.span
                          key={balance}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          ₹<AnimatedCounter value={balance} />
                        </motion.span>
                      ) : (
                        <span className="tracking-widest">₹••••••</span>
                      )}
                    </h2>
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <Sparkles className="h-4 w-4 text-indigo-400/50" />
                    </motion.div>
                  </div>
                </div>
                <motion.div
                  animate={{
                    boxShadow: ["0 0 0 0 rgba(99,102,241,0)", "0 0 0 8px rgba(99,102,241,0.1)", "0 0 0 0 rgba(99,102,241,0)"],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="p-3 rounded-xl bg-indigo-500/20"
                >
                  <Wallet className="h-6 w-6 text-indigo-400" />
                </motion.div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50"
                >
                  <p className="text-xs text-slate-500 mb-1">Available</p>
                  <p className="text-lg font-semibold text-white">
                    ₹<AnimatedCounter value={balance - locked} />
                  </p>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50"
                >
                  <p className="text-xs text-slate-500 mb-1">Locked</p>
                  <p className="text-lg font-semibold text-amber-400">
                    ₹<AnimatedCounter value={locked} />
                  </p>
                </motion.div>
              </div>

              <div className="flex gap-3 mb-4">
                {quickActions.map((action, i) => (
                  <motion.div
                    key={action.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex-1"
                  >
                    <Link to={action.path}>
                      <motion.div
                        whileHover={{ scale: 1.03, y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        className={cn(
                          "rounded-xl p-3 bg-gradient-to-br text-white cursor-pointer relative overflow-hidden group",
                          action.color
                        )}
                      >
                        <div className="relative z-10">
                          <action.icon className="h-5 w-5 mb-1" />
                          <p className="text-xs font-semibold">{action.label}</p>
                          <p className="text-[10px] text-white/60">{action.desc}</p>
                        </div>
                        <motion.div
                          className="absolute inset-0 bg-white/10"
                          initial={{ x: "-100%" }}
                          whileHover={{ x: "100%" }}
                          transition={{ duration: 0.5 }}
                        />
                      </motion.div>
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-800/50">
                <BalanceSparkline />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <Card className="relative overflow-hidden border border-slate-800/50 bg-gradient-to-br from-slate-900 to-slate-950 backdrop-blur-xl shadow-2xl shadow-emerald-500/5">
            <motion.div
              className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 6, repeat: Infinity }}
            />
            <CardHeader className="relative">
              <CardTitle className="text-white text-sm flex items-center gap-2">
                <Banknote className="h-4 w-4 text-emerald-400" />
                Earnings Wallet
              </CardTitle>
            </CardHeader>
            <CardContent className="relative">
              <p className="text-3xl font-bold text-white mb-1">
                ₹<AnimatedCounter value={38750} />
              </p>
              <p className="text-xs text-slate-500">Available for withdrawal</p>
              <div className="mt-3 h-1.5 rounded-full bg-slate-700/50 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "65%" }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-green-400"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden border border-slate-800/50 bg-gradient-to-br from-slate-900 to-slate-950 backdrop-blur-xl shadow-2xl shadow-amber-500/5">
            <motion.div
              className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 7, repeat: Infinity }}
            />
            <CardHeader className="relative">
              <CardTitle className="text-white text-sm flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-amber-400" />
                Commission Earned
              </CardTitle>
            </CardHeader>
            <CardContent className="relative">
              <p className="text-3xl font-bold text-white mb-1">
                ₹<AnimatedCounter value={12450} />
              </p>
              <div className="flex items-center gap-1 text-xs">
                <TrendingUp className="h-3 w-3 text-emerald-400" />
                <span className="text-emerald-400">+₹2,350</span>
                <span className="text-slate-500">this month</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <Tabs defaultValue="transactions" className="space-y-4">
        <div className="flex items-center justify-between">
          <TabsList className="bg-slate-800/60 border border-slate-700/50">
            <TabsTrigger value="transactions" className="text-slate-400 data-[state=active]:text-white data-[state=active]:bg-slate-700">
              <ArrowDownUp className="h-4 w-4 mr-2" />
              Transactions
            </TabsTrigger>
            <TabsTrigger value="statements" className="text-slate-400 data-[state=active]:text-white data-[state=active]:bg-slate-700">
              <Download className="h-4 w-4 mr-2" />
              Statements
            </TabsTrigger>
          </TabsList>
          <div className="flex gap-2">
            {["success", "pending", "failed"].map((s) => (
              <motion.button
                key={s}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilterStatus(filterStatus === s ? null : s)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-medium border transition-all capitalize",
                  filterStatus === s
                    ? "bg-indigo-500/20 text-indigo-400 border-indigo-500/30"
                    : "bg-slate-800/40 text-slate-500 border-slate-700 hover:border-slate-600"
                )}
              >
                {s}
              </motion.button>
            ))}
          </div>
        </div>

        <TabsContent value="transactions">
          <Card className="border border-slate-800/50 bg-slate-900/80 backdrop-blur-xl">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-800">
                      <th className="text-left py-4 px-4 text-slate-400 font-medium">Description</th>
                      <th className="text-left py-4 px-4 text-slate-400 font-medium">Date</th>
                      <th className="text-right py-4 px-4 text-slate-400 font-medium">Amount</th>
                      <th className="text-center py-4 px-4 text-slate-400 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <AnimatePresence mode="popLayout">
                      {filteredTransactions.length === 0 ? (
                        <motion.tr
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                        >
                          <td colSpan={4} className="py-12 text-center">
                            <motion.div
                              animate={{ y: [0, -5, 0] }}
                              transition={{ duration: 3, repeat: Infinity }}
                            >
                              <AlertCircle className="h-8 w-8 text-slate-600 mx-auto mb-2" />
                            </motion.div>
                            <p className="text-slate-500 text-sm">No transactions found</p>
                          </td>
                        </motion.tr>
                      ) : (
                        filteredTransactions.map((tx, i) => {
                          const status = statusConfig[tx.status as keyof typeof statusConfig] || statusConfig.pending;
                          const StatusIcon = status.icon;
                          return (
                            <motion.tr
                              key={tx.id}
                              layout
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              transition={{ delay: i * 0.03 }}
                              className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors group"
                            >
                              <td className="py-4 px-4">
                                <div className="flex items-center gap-3">
                                  <Avatar className="h-9 w-9 rounded-lg">
                                    <AvatarFallback className={cn("bg-gradient-to-br text-xs font-bold rounded-lg", tx.avatarBg, tx.avatarText)}>
                                      {tx.initials}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <p className="text-slate-200 font-medium group-hover:text-white transition-colors">{tx.description}</p>
                                    <p className="text-xs text-slate-500 flex items-center gap-1">
                                      {tx.service}
                                      <span className="text-slate-700">•</span>
                                      <span className="font-mono text-[10px]">#{tx.id.padStart(4, "0")}</span>
                                    </p>
                                  </div>
                                </div>
                              </td>
                              <td className="py-4 px-4 text-slate-400 text-xs">{tx.date}</td>
                              <td className={cn(
                                "py-4 px-4 text-right font-medium",
                                tx.type === "credit" ? "text-emerald-400" : "text-red-400"
                              )}>
                                <motion.span
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  transition={{ type: "spring", delay: i * 0.03 }}
                                  className="flex items-center justify-end gap-1"
                                >
                                  {tx.type === "credit" ? (
                                    <ArrowDownLeft className="h-3.5 w-3.5" />
                                  ) : (
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                  )}
                                  {tx.type === "credit" ? "+" : "-"}₹{tx.amount.toLocaleString()}
                                </motion.span>
                              </td>
                              <td className="py-4 px-4 text-center">
                                <Badge
                                  variant="outline"
                                  className={cn(
                                    "text-xs transition-all",
                                    status.badge
                                  )}
                                >
                                  <StatusIcon className="h-3 w-3 mr-1" />
                                  {tx.status}
                                </Badge>
                              </td>
                            </motion.tr>
                          );
                        })
                      )}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="statements">
          <Card className="border border-slate-800/50 bg-slate-900/80 backdrop-blur-xl">
            <CardContent className="p-6">
              <AnimatePresence mode="popLayout">
                {(mockWalletStatement?.statements || []).map((stmt: WalletStmt, i) => (
                  <motion.div
                    key={stmt.month}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center justify-between py-4 border-b border-slate-800/50 last:border-0 hover:bg-slate-800/20 rounded-lg px-3 -mx-3 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-slate-800/60 border border-slate-700/50 flex items-center justify-center">
                        <Banknote className="h-4 w-4 text-slate-400" />
                      </div>
                      <div>
                        <p className="text-slate-200 font-medium">{stmt.month}</p>
                        <p className="text-xs text-slate-500">{stmt.year}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-slate-200 font-medium">₹{stmt.total.toLocaleString()}</p>
                      <p className={cn(
                        "text-xs flex items-center gap-0.5 justify-end",
                        stmt.growth >= 0 ? "text-emerald-400" : "text-red-400"
                      )}>
                        {stmt.growth >= 0 ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : (
                          <TrendingDown className="h-3 w-3" />
                        )}
                        {stmt.growth >= 0 ? "+" : ""}{stmt.growth}%
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
