import { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, ArrowLeft, Zap, BookOpen, Library, Building2, Bus, FileText } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const institutions = [
  "Delhi University", "Mumbai University", "IIT Bombay", "IIT Delhi",
  "Amity University", "SRM Institute", "VIT University", "Christ University",
  "BITS Pilani", "LPU", "Manipal University", "KIIT University",
];

const feeTypes = ["Tuition Fee", "Exam Fee", "Hostel Fee", "Library Fee", "Transport Fee", "Other"];

const feeIcons: Record<string, LucideIcon> = {
  "Tuition Fee": BookOpen,
  "Exam Fee": GraduationCap,
  "Hostel Fee": Building2,
  "Library Fee": Library,
  "Transport Fee": Bus,
  "Other": FileText,
};

export default function EducationFeesPage() {
  const navigate = useNavigate();
  const [studentId, setStudentId] = useState("");
  const [institute, setInstitute] = useState("");
  const [feeType, setFeeType] = useState("");
  const [amount, setAmount] = useState("");

  const FeeIcon = feeIcons[feeType] || GraduationCap;

  return (
    <div className="space-y-6 p-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4">
        <motion.button whileHover={{ x: -4 }} onClick={() => navigate(-1)} className="text-muted-foreground hover:text-card-foreground p-2 rounded-lg hover:bg-muted transition-colors">
          <ArrowLeft className="h-5 w-5" />
        </motion.button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Education Fees</h1>
          <p className="text-muted-foreground mt-1">Pay school / college fees online</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="glow-card border-border bg-card">
            <CardHeader>
              <CardTitle className="text-card-foreground flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-indigo-400" />
                Student Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Student ID / Roll Number" value={studentId} onChange={(e) => setStudentId(e.target.value)} className="pl-10 h-12 bg-muted border-border text-card-foreground placeholder:text-muted-foreground" />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground flex items-center gap-1">
                  <Building2 className="h-3 w-3" />
                  Institution
                </label>
                <select value={institute} onChange={(e) => setInstitute(e.target.value)} className="w-full h-12 px-3 bg-muted border border-border text-card-foreground rounded-lg">
                  <option value="">Select institution</option>
                  {institutions.map((i) => (<option key={i} value={i}>{i}</option>))}
                </select>
              </div>
              <p className="text-sm font-medium text-card-foreground">Fee Type</p>
              <div className="flex flex-wrap gap-2">
                {feeTypes.map((f) => {
                  const FIcon = feeIcons[f] || GraduationCap;
                  return (
                    <button key={f} onClick={() => setFeeType(f)} className={cn("flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm border transition-all", feeType === f ? "border-indigo-500 bg-indigo-500/20 text-indigo-300 shadow-lg shadow-indigo-500/10" : "border-border bg-muted text-muted-foreground hover:border-indigo-400/50")}>
                      <FIcon className="h-4 w-4" />
                      {f}
                    </button>
                  );
                })}
              </div>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-bold text-lg">₹</span>
                <Input placeholder="Fee Amount" value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))} className="pl-9 h-12 bg-muted border-border text-card-foreground placeholder:text-muted-foreground" />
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
              {feeType && (
                <div className="flex items-center gap-3 p-3 rounded-lg bg-indigo-500/10 border border-indigo-500/20 mb-2">
                  <FeeIcon className="h-6 w-6 text-indigo-400" />
                  <span className="text-sm font-medium text-card-foreground">{feeType}</span>
                </div>
              )}
              <div className="flex justify-between text-sm p-2 rounded-lg bg-muted/50">
                <span className="text-muted-foreground">Student ID</span>
                <span className="text-card-foreground font-mono">{studentId || <span className="text-muted-foreground">-</span>}</span>
              </div>
              <div className="flex justify-between text-sm p-2 rounded-lg bg-muted/50">
                <span className="text-muted-foreground">Institution</span>
                <span className="text-card-foreground">{institute || <span className="text-muted-foreground">-</span>}</span>
              </div>
              {amount && <div className="flex justify-between text-sm border-t border-border pt-3">
                <span className="text-muted-foreground">Amount</span>
                <span className="text-xl font-bold text-card-foreground">₹{parseInt(amount).toLocaleString()}</span>
              </div>}
              <Button disabled={!studentId || !institute || !amount} className="w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/20 mt-2">
                <Zap className="h-4 w-4 mr-2" /> Pay Fees
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
