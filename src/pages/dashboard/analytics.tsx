import { useState } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  Activity,
  Download,
  Calendar,
  Filter,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart as RPieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  LineChart,
  Line,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { cn } from "@/lib/utils";
import { staticAnalytics } from "@/mock/data";

const PIE_COLORS = ["#10b981", "#ef4444", "#f59e0b", "#6366f1", "#ec4899"];
const PROVIDER_COLORS = ["#6366f1", "#f59e0b", "#10b981"];

export default function AnalyticsPage() {
  const [period, setPeriod] = useState<"7d" | "30d" | "90d">("7d");

  const providerData = staticAnalytics.providerUsage?.map((p: { name: string; value: number }) => ({
    name: p.name,
    value: p.value,
  })) || [
    { name: "RAZORPAY", value: 45 },
    { name: "PAYULOG", value: 30 },
    { name: "RAZORPAYCROWPEFAST", value: 25 },
  ];

  return (
    <div className="space-y-6 p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between flex-wrap gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-white">Analytics</h1>
          <p className="text-slate-400 mt-1">Detailed insights and performance metrics</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-slate-800/60 rounded-lg p-1">
            {(["7d", "30d", "90d"] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={cn(
                  "px-3 py-1.5 text-sm rounded-md transition-all",
                  period === p
                    ? "bg-indigo-500/20 text-indigo-300"
                    : "text-slate-400 hover:text-slate-300"
                )}
              >
                {p}
              </button>
            ))}
          </div>
          <Button variant="outline" size="sm" className="border-slate-700 text-slate-400">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Volume", value: staticAnalytics.totalTransactions, icon: Activity, color: "text-indigo-400", trend: "+12.5%" },
          { label: "Success Rate", value: `${((staticAnalytics.successTransactions / (staticAnalytics.totalTransactions || 1)) * 100).toFixed(1)}%`, icon: TrendingUp, color: "text-emerald-400", trend: "+3.2%" },
          { label: "Avg. Transaction", value: `₹${Math.round(staticAnalytics.revenue / (staticAnalytics.totalTransactions || 1)).toLocaleString()}`, icon: BarChart3, color: "text-amber-400", trend: "+5%", isText: true },
          { label: "Failure Rate", value: `${((staticAnalytics.failedTransactions / (staticAnalytics.totalTransactions || 1)) * 100).toFixed(1)}%`, icon: TrendingDown, color: "text-red-400", trend: "-1.8%" },
        ].map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="border border-slate-800/50 bg-slate-900/80 backdrop-blur-sm">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm text-slate-400">{item.label}</p>
                  <item.icon className={cn("h-5 w-5", item.color)} />
                </div>
                <p className="text-2xl font-bold text-white">
                  {item.isText ? item.value : <><AnimatedCounter value={item.value as number} /></>}
                </p>
                <p className="text-xs text-emerald-400 mt-1">{item.trend}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Tabs defaultValue="volume" className="space-y-4">
        <TabsList className="bg-slate-800/60 border border-slate-700/50">
          <TabsTrigger value="volume" className="text-slate-400 data-[state=active]:text-white data-[state=active]:bg-slate-700">
            <Activity className="h-4 w-4 mr-2" />
            Volume
          </TabsTrigger>
          <TabsTrigger value="revenue" className="text-slate-400 data-[state=active]:text-white data-[state=active]:bg-slate-700">
            <BarChart3 className="h-4 w-4 mr-2" />
            Revenue
          </TabsTrigger>
          <TabsTrigger value="providers" className="text-slate-400 data-[state=active]:text-white data-[state=active]:bg-slate-700">
            <PieChart className="h-4 w-4 mr-2" />
            Providers
          </TabsTrigger>
        </TabsList>

        <TabsContent value="volume">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            key={`volume-${period}`}
          >
            <Card className="border border-slate-800/50 bg-slate-900/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white text-lg">Transaction Volume Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <AreaChart data={staticAnalytics.volumeTrend}>
                    <defs>
                      <linearGradient id="vGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="date" stroke="#64748b" tick={{ fill: "#64748b" }} />
                    <YAxis stroke="#64748b" tick={{ fill: "#64748b" }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e293b",
                        border: "1px solid #334155",
                        borderRadius: "8px",
                        color: "#f1f5f9",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#6366f1"
                      fill="url(#vGrad)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="revenue">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            key={`revenue-${period}`}
          >
            <Card className="border border-slate-800/50 bg-slate-900/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white text-lg">Revenue Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={staticAnalytics.revenueTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="date" stroke="#64748b" tick={{ fill: "#64748b" }} />
                    <YAxis stroke="#64748b" tick={{ fill: "#64748b" }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e293b",
                        border: "1px solid #334155",
                        borderRadius: "8px",
                        color: "#f1f5f9",
                      }}
                    />
                    <Bar dataKey="value" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="providers">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <Card className="border border-slate-800/50 bg-slate-900/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Provider Usage</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <RPieChart>
                      <Pie
                        data={providerData}
                        cx="50%"
                        cy="50%"
                        innerRadius={80}
                        outerRadius={120}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {providerData.map((_, i) => (
                          <Cell key={i} fill={PROVIDER_COLORS[i % PROVIDER_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#1e293b",
                          border: "1px solid #334155",
                          borderRadius: "8px",
                          color: "#f1f5f9",
                        }}
                      />
                      <Legend
                        wrapperStyle={{ color: "#94a3b8" }}
                        formatter={(v) => <span className="text-slate-400">{v}</span>}
                      />
                    </RPieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <Card className="border border-slate-800/50 bg-slate-900/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Provider Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {providerData.map((provider, i) => (
                      <div key={provider.name} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-slate-300">{provider.name}</span>
                          <span className="text-sm font-medium text-white">{provider.value}%</span>
                        </div>
                        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${provider.value}%` }}
                            transition={{ delay: i * 0.2, duration: 1, ease: "easeOut" }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: PROVIDER_COLORS[i % PROVIDER_COLORS.length] }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
