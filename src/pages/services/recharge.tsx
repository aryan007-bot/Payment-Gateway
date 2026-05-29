import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Smartphone, Search, Zap, CheckCircle2, ArrowLeft, Signal, Wifi } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const operators = ["Airtel", "Jio", "VI", "BSNL"];
const plans = [
  { name: "₹299", data: "2GB/day", validity: "28 days", desc: "Unlimited calls + 100 SMS/day", popular: true },
  { name: "₹499", data: "3GB/day", validity: "56 days", desc: "Unlimited calls + 100 SMS/day" },
  { name: "₹999", data: "2GB/day", validity: "84 days", desc: "Unlimited calls + 100 SMS/day" },
  { name: "₹1799", data: "2.5GB/day", validity: "365 days", desc: "Unlimited calls + 100 SMS/day" },
];

const operatorIcons: Record<string, any> = {
  Airtel: Signal,
  Jio: Wifi,
  VI: Smartphone,
  BSNL: Signal,
};

export default function RechargePage() {
  const navigate = useNavigate();
  const [mobile, setMobile] = useState("");
  const [operator, setOperator] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("");

  return (
    <div className="space-y-6 p-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4">
        <motion.button whileHover={{ x: -4 }} onClick={() => navigate(-1)} className="text-muted-foreground hover:text-card-foreground p-2 rounded-lg hover:bg-muted transition-colors">
          <ArrowLeft className="h-5 w-5" />
        </motion.button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Mobile Recharge</h1>
          <p className="text-muted-foreground mt-1">Recharge any prepaid mobile number</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="glow-card border-border bg-card">
            <CardHeader>
              <CardTitle className="text-card-foreground flex items-center gap-2">
                <Smartphone className="h-5 w-5 text-indigo-400" />
                Mobile Number
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Enter 10-digit mobile number"
                  maxLength={10}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                  className="pl-10 h-12 bg-muted border-border text-card-foreground placeholder:text-muted-foreground"
                />
              </div>

              <p className="text-sm font-medium text-card-foreground">Select Operator</p>
              <div className="grid grid-cols-4 gap-2">
                {operators.map((op) => {
                  const OpIcon = operatorIcons[op] || Smartphone;
                  return (
                    <button
                      key={op}
                      onClick={() => setOperator(op)}
                      className={cn(
                        "flex flex-col items-center gap-1.5 p-3 rounded-xl text-sm font-medium border transition-all",
                        operator === op
                          ? "border-indigo-500 bg-indigo-500/20 text-indigo-300 shadow-lg shadow-indigo-500/10"
                          : "border-border bg-muted text-muted-foreground hover:border-indigo-400/50"
                      )}
                    >
                      <OpIcon className={cn("h-5 w-5", operator === op ? "text-indigo-400" : "text-muted-foreground")} />
                      {op}
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {mobile.length === 10 && operator && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="glow-card border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-card-foreground">Recommended Plans</CardTitle>
                  <CardDescription>Popular plans for {operator}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {plans.map((plan) => (
                      <motion.button
                        key={plan.name}
                        whileHover={{ y: -3 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedPlan(plan.name)}
                        className={cn(
                          "p-4 rounded-xl border text-left transition-all relative overflow-hidden",
                          selectedPlan === plan.name
                            ? "border-indigo-500 bg-indigo-500/10"
                            : "border-border bg-muted/50 hover:border-indigo-400/50"
                        )}
                      >
                        {plan.popular && (
                          <div className="absolute top-0 right-0">
                            <div className="bg-gradient-to-l from-indigo-600 to-purple-600 text-white text-[8px] font-bold px-3 py-0.5 rounded-bl-lg">
                              POPULAR
                            </div>
                          </div>
                        )}
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-lg font-bold text-card-foreground">{plan.name}</span>
                          {selectedPlan === plan.name && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: "spring" }}
                            >
                              <CheckCircle2 className="h-5 w-5 text-indigo-400" />
                            </motion.div>
                          )}
                        </div>
                        <p className="text-sm text-indigo-400 font-medium">{plan.data}</p>
                        <p className="text-xs text-muted-foreground mt-1">Validity: {plan.validity}</p>
                        <p className="text-xs text-muted-foreground/70 mt-1">{plan.desc}</p>
                      </motion.button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>

        <div className="space-y-4">
          <Card className="glow-card border-border bg-card sticky top-6">
            <CardHeader>
              <CardTitle className="text-card-foreground text-sm flex items-center gap-2">
                <Zap className="h-4 w-4 text-amber-400" />
                Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm p-2 rounded-lg bg-muted/50">
                <span className="text-muted-foreground">Mobile</span>
                <span className="text-card-foreground font-mono">{mobile || <span className="text-muted-foreground">-</span>}</span>
              </div>
              <div className="flex justify-between text-sm p-2 rounded-lg bg-muted/50">
                <span className="text-muted-foreground">Operator</span>
                <span className="text-card-foreground">{operator || <span className="text-muted-foreground">-</span>}</span>
              </div>
              <div className="flex justify-between text-sm p-2 rounded-lg bg-muted/50">
                <span className="text-muted-foreground">Plan</span>
                <span className="text-card-foreground font-medium">{selectedPlan || <span className="text-muted-foreground">-</span>}</span>
              </div>
              {selectedPlan && (
                <div className="flex justify-between text-sm border-t border-border pt-3">
                  <span className="text-muted-foreground">Amount</span>
                  <span className="text-xl font-bold text-card-foreground">{selectedPlan}</span>
                </div>
              )}
              <Button
                disabled={!mobile || !operator || !selectedPlan}
                className="w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/20 mt-2"
              >
                <Zap className="h-4 w-4 mr-2" />
                Recharge Now
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
