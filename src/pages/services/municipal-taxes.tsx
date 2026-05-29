import { useState } from "react";
import { motion } from "framer-motion";
import { Building2, ArrowLeft, Zap, Search, MapPin, Home, Landmark } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const cities = ["Delhi", "Mumbai", "Bangalore", "Chennai", "Kolkata", "Hyderabad", "Pune", "Ahmedabad"];

export default function MunicipalTaxesPage() {
  const navigate = useNavigate();
  const [propertyId, setPropertyId] = useState("");
  const [city, setCity] = useState("");
  const [amount, setAmount] = useState("");

  return (
    <div className="space-y-6 p-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4">
        <motion.button whileHover={{ x: -4 }} onClick={() => navigate(-1)} className="text-muted-foreground hover:text-card-foreground p-2 rounded-lg hover:bg-muted transition-colors">
          <ArrowLeft className="h-5 w-5" />
        </motion.button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Municipal Taxes</h1>
          <p className="text-muted-foreground mt-1">Pay your property / house tax online</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="glow-card border-border bg-card">
            <CardHeader>
              <CardTitle className="text-card-foreground flex items-center gap-2">
                <Landmark className="h-5 w-5 text-indigo-400" />
                Property Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Property ID / Assessment Number" value={propertyId} onChange={(e) => setPropertyId(e.target.value)} className="pl-10 h-12 bg-muted border-border text-card-foreground placeholder:text-muted-foreground" />
              </div>
              <p className="text-sm font-medium text-card-foreground flex items-center gap-2">
                <MapPin className="h-4 w-4 text-indigo-400" />
                City
              </p>
              <div className="grid grid-cols-4 gap-2">
                {cities.map((c) => (
                  <button key={c} onClick={() => setCity(c)} className={cn("flex flex-col items-center gap-1 p-2.5 rounded-lg text-sm border transition-all", city === c ? "border-indigo-500 bg-indigo-500/20 text-indigo-300 shadow-lg shadow-indigo-500/10" : "border-border bg-muted text-muted-foreground hover:border-indigo-400/50")}>
                    <MapPin className={cn("h-4 w-4", city === c ? "text-indigo-400" : "text-muted-foreground")} />
                    {c}
                  </button>
                ))}
              </div>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-bold text-lg">₹</span>
                <Input placeholder="Tax Amount" value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))} className="pl-9 h-12 bg-muted border-border text-card-foreground placeholder:text-muted-foreground" />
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
                <span className="text-muted-foreground">Property ID</span>
                <span className="text-card-foreground font-mono">{propertyId || <span className="text-muted-foreground">-</span>}</span>
              </div>
              <div className="flex justify-between text-sm p-2 rounded-lg bg-muted/50">
                <span className="text-muted-foreground">City</span>
                <span className="text-card-foreground">{city || <span className="text-muted-foreground">-</span>}</span>
              </div>
              {amount && <div className="flex justify-between text-sm border-t border-border pt-3">
                <span className="text-muted-foreground">Amount</span>
                <span className="text-xl font-bold text-card-foreground">₹{parseInt(amount).toLocaleString()}</span>
              </div>}
              <Button disabled={!propertyId || !city || !amount} className="w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/20 mt-2">
                <Zap className="h-4 w-4 mr-2" /> Pay Tax
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
