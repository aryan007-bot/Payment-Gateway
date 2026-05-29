import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, ArrowLeft, Zap, CheckCircle2, CalendarDays, HeartPulse, Building2, Car, Globe } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const insurers = ["LIC", "HDFC Life", "ICICI Prudential", "SBI Life", "Max Life", "Tata AIA"];
const insuranceTypes = ["Life Insurance", "Health Insurance", "Motor Insurance", "Travel Insurance"];

const typeIcons: Record<string, any> = {
  "Life Insurance": Shield,
  "Health Insurance": HeartPulse,
  "Motor Insurance": Car,
  "Travel Insurance": Globe,
};

export default function InsurancePage() {
  const navigate = useNavigate();
  const [policyNo, setPolicyNo] = useState("");
  const [insurer, setInsurer] = useState("");
  const [insType, setInsType] = useState("");
  const [dob, setDob] = useState("");
  const [amount, setAmount] = useState("");

  return (
    <div className="space-y-6 p-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4">
        <motion.button whileHover={{ x: -4 }} onClick={() => navigate(-1)} className="text-muted-foreground hover:text-card-foreground p-2 rounded-lg hover:bg-muted transition-colors">
          <ArrowLeft className="h-5 w-5" />
        </motion.button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Insurance Premium</h1>
          <p className="text-muted-foreground mt-1">Pay your insurance premiums</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="glow-card border-border bg-card">
            <CardHeader>
              <CardTitle className="text-card-foreground flex items-center gap-2">
                <Shield className="h-5 w-5 text-indigo-400" />
                Insurance Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs text-muted-foreground">Insurance Type</label>
                  <div className="relative">
                    <select value={insType} onChange={(e) => setInsType(e.target.value)} className="w-full h-12 pl-3 bg-muted border border-border text-card-foreground rounded-lg appearance-none">
                      <option value="">Select type</option>
                      {insuranceTypes.map((t) => (<option key={t} value={t}>{t}</option>))}
                    </select>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-muted-foreground">Insurer</label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <select value={insurer} onChange={(e) => setInsurer(e.target.value)} className="w-full h-12 pl-9 bg-muted border border-border text-card-foreground rounded-lg appearance-none">
                      <option value="">Select insurer</option>
                      {insurers.map((i) => (<option key={i} value={i}>{i}</option>))}
                    </select>
                  </div>
                </div>
              </div>
              <div className="relative">
                <Shield className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Policy Number" value={policyNo} onChange={(e) => setPolicyNo(e.target.value)} className="pl-10 h-12 bg-muted border-border text-card-foreground placeholder:text-muted-foreground" />
              </div>
              <div className="relative">
                <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className="pl-10 h-12 bg-muted border-border text-card-foreground" />
              </div>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-bold text-lg">₹</span>
                <Input placeholder="Premium Amount" value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))} className="pl-9 h-12 bg-muted border-border text-card-foreground placeholder:text-muted-foreground" />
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
                <span className="text-muted-foreground">Policy</span>
                <span className="text-card-foreground font-mono">{policyNo || <span className="text-muted-foreground">-</span>}</span>
              </div>
              <div className="flex justify-between text-sm p-2 rounded-lg bg-muted/50">
                <span className="text-muted-foreground">Type</span>
                <span className="text-card-foreground">{insType || <span className="text-muted-foreground">-</span>}</span>
              </div>
              <div className="flex justify-between text-sm p-2 rounded-lg bg-muted/50">
                <span className="text-muted-foreground">Insurer</span>
                <span className="text-card-foreground">{insurer || <span className="text-muted-foreground">-</span>}</span>
              </div>
              {amount && <div className="flex justify-between text-sm border-t border-border pt-3">
                <span className="text-muted-foreground">Amount</span>
                <span className="text-xl font-bold text-card-foreground">₹{parseInt(amount).toLocaleString()}</span>
              </div>}
              <Button disabled={!policyNo || !insurer || !amount} className="w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/20 mt-2">
                <Zap className="h-4 w-4 mr-2" /> Pay Premium
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
