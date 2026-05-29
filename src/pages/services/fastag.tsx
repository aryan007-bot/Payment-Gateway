import { useState } from "react";
import { motion } from "framer-motion";
import { Car, ArrowLeft, Zap, CheckCircle2, Fuel, Route } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const providers = ["Indian Oil", "BPCL", "HPCL", "Park+", "FASTag"];
const amounts = [500, 1000, 2000, 5000, 10000];

export default function FastagPage() {
  const navigate = useNavigate();
  const [vehicleNo, setVehicleNo] = useState("");
  const [provider, setProvider] = useState("");
  const [amount, setAmount] = useState("");

  return (
    <div className="space-y-6 p-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4">
        <motion.button whileHover={{ x: -4 }} onClick={() => navigate(-1)} className="text-muted-foreground hover:text-card-foreground p-2 rounded-lg hover:bg-muted transition-colors">
          <ArrowLeft className="h-5 w-5" />
        </motion.button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">FASTag Recharge</h1>
          <p className="text-muted-foreground mt-1">Recharge your FASTag account</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="glow-card border-border bg-card">
            <CardHeader>
              <CardTitle className="text-card-foreground flex items-center gap-2">
                <Route className="h-5 w-5 text-indigo-400" />
                Vehicle & Provider Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Car className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Vehicle Number (e.g. UP32AB1234)" value={vehicleNo} onChange={(e) => setVehicleNo(e.target.value.toUpperCase())} className="pl-10 h-12 bg-muted border-border text-card-foreground placeholder:text-muted-foreground uppercase" />
              </div>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-bold text-lg">₹</span>
                <Input placeholder="Recharge Amount" value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))} className="pl-9 h-12 bg-muted border-border text-card-foreground placeholder:text-muted-foreground" />
              </div>
              <div className="flex flex-wrap gap-2">
                {amounts.map((a) => (
                  <button
                    key={a}
                    onClick={() => setAmount(String(a))}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm font-medium border transition-all",
                      amount === String(a)
                        ? "border-indigo-500 bg-indigo-500/20 text-indigo-300"
                        : "border-border bg-muted text-muted-foreground hover:border-indigo-400/50"
                    )}
                  >
                    ₹{a.toLocaleString()}
                  </button>
                ))}
              </div>
              <p className="text-sm font-medium text-card-foreground">Provider</p>
              <div className="grid grid-cols-2 gap-2">
                {providers.map((p) => (
                  <button key={p} onClick={() => setProvider(p)} className={cn("flex items-center gap-2 p-3 rounded-xl text-sm border transition-all", provider === p ? "border-indigo-500 bg-indigo-500/20 text-indigo-300 shadow-lg shadow-indigo-500/10" : "border-border bg-muted text-muted-foreground hover:border-indigo-400/50")}>
                    <Fuel className={cn("h-4 w-4", provider === p ? "text-indigo-400" : "text-muted-foreground")} />
                    {p}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="glow-card border-border bg-card sticky top-6">
            <CardHeader>
              <CardTitle className="text-card-foreground text-sm flex items-center gap-2">
                <Zap className="h-4 w-4 text-amber-400" />
                Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm p-2 rounded-lg bg-muted/50">
                <span className="text-muted-foreground">Vehicle</span>
                <span className="text-card-foreground font-mono">{vehicleNo || <span className="text-muted-foreground">-</span>}</span>
              </div>
              <div className="flex justify-between text-sm p-2 rounded-lg bg-muted/50">
                <span className="text-muted-foreground">Provider</span>
                <span className="text-card-foreground">{provider || <span className="text-muted-foreground">-</span>}</span>
              </div>
              {amount && <div className="flex justify-between text-sm border-t border-border pt-3">
                <span className="text-muted-foreground">Amount</span>
                <span className="text-xl font-bold text-card-foreground">₹{parseInt(amount).toLocaleString()}</span>
              </div>}
              <Button disabled={!vehicleNo || !provider || !amount} className="w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/20 mt-2">
                <Zap className="h-4 w-4 mr-2" /> Recharge Now
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
