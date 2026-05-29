import { useState } from "react";
import { motion } from "framer-motion";
import { CreditCard as CreditCardIcon, ArrowLeft, Zap, Building2, CheckCircle2, Wallet } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const banks = ["HDFC Bank", "ICICI Bank", "SBI", "Axis Bank", "Kotak Mahindra", "Standard Chartered", "American Express", "Citi Bank"];
const quickAmounts = [5000, 10000, 25000, 50000, 100000];

export default function CreditCardPage() {
  const navigate = useNavigate();
  const [cardLast4, setCardLast4] = useState("");
  const [bank, setBank] = useState("");
  const [amount, setAmount] = useState("");

  return (
    <div className="space-y-6 p-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4">
        <motion.button whileHover={{ x: -4 }} onClick={() => navigate(-1)} className="text-muted-foreground hover:text-card-foreground p-2 rounded-lg hover:bg-muted transition-colors">
          <ArrowLeft className="h-5 w-5" />
        </motion.button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Credit Card Bill Payment</h1>
          <p className="text-muted-foreground mt-1">Pay your credit card bills instantly</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="glow-card border-border bg-card">
            <CardHeader>
              <CardTitle className="text-card-foreground flex items-center gap-2">
                <CreditCardIcon className="h-5 w-5 text-indigo-400" />
                Card Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <CreditCardIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Last 4 digits of card" maxLength={4} value={cardLast4} onChange={(e) => setCardLast4(e.target.value.replace(/\D/g, ""))} className="pl-10 h-12 bg-muted border-border text-card-foreground placeholder:text-muted-foreground tracking-widest text-center text-lg" />
              </div>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <select value={bank} onChange={(e) => setBank(e.target.value)} className="w-full pl-10 h-12 bg-muted border border-border text-card-foreground rounded-lg appearance-none">
                  <option value="">Select bank</option>
                  {banks.map((b) => (<option key={b} value={b}>{b}</option>))}
                </select>
              </div>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-bold text-lg">₹</span>
                <Input placeholder="Bill Amount" value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))} className="pl-9 h-12 bg-muted border-border text-card-foreground placeholder:text-muted-foreground" />
              </div>
              <div className="flex flex-wrap gap-2">
                {quickAmounts.map((a) => (
                  <button
                    key={a}
                    onClick={() => setAmount(String(a))}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-xs font-medium border transition-all",
                      amount === String(a)
                        ? "border-indigo-500 bg-indigo-500/20 text-indigo-300"
                        : "border-border bg-muted text-muted-foreground hover:border-indigo-400/50"
                    )}
                  >
                    ₹{a.toLocaleString()}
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
              {cardLast4 && (
                <div className="flex items-center gap-3 p-3 rounded-lg bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 mb-2">
                  <CreditCardIcon className="h-6 w-6 text-indigo-400" />
                  <div>
                    <p className="text-xs text-muted-foreground">Card ending in</p>
                    <p className="text-sm font-mono font-bold text-card-foreground tracking-widest">•••• {cardLast4}</p>
                  </div>
                </div>
              )}
              <div className="flex justify-between text-sm p-2 rounded-lg bg-muted/50">
                <span className="text-muted-foreground">Bank</span>
                <span className="text-card-foreground">{bank || <span className="text-muted-foreground">-</span>}</span>
              </div>
              {amount && <div className="flex justify-between text-sm border-t border-border pt-3">
                <span className="text-muted-foreground">Amount</span>
                <span className="text-xl font-bold text-card-foreground">₹{parseInt(amount).toLocaleString()}</span>
              </div>}
              <Button disabled={!cardLast4 || !bank || !amount} className="w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/20 mt-2">
                <Zap className="h-4 w-4 mr-2" /> Pay Bill
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
