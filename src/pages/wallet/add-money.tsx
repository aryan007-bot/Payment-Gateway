import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Wallet,
  CreditCard,
  Building2,
  Smartphone,
  Info,
  AlertCircle,
  Check,
  Zap,
  QrCode,
  Copy,
  CheckCircle2,
  Shield,
  Banknote,
  Sparkles,
  Star,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const gateways = [
  { id: "razorpay", name: "RAZORPAY", fee: 3.5, min: 100, max: 500000, color: "#6366f1", popular: true },
  { id: "payulog", name: "PAYULOG", fee: 2.5, min: 100, max: 500000, color: "#10b981", popular: false },
  { id: "razorpaycrowpefast", name: "RAZORPAYCROWPEFAST", fee: 1.67, min: 100, max: 500000, color: "#f59e0b", popular: false },
];

const quickAmounts = [500, 1000, 2000, 5000, 10000, 25000];

function ScanLine() {
  return (
    <motion.div
      className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-indigo-400 to-transparent"
      animate={{ top: ["0%", "100%", "0%"] }}
      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
    />
  );
}

export default function AddMoneyPage() {
  const navigate = useNavigate();
  const [selectedGateway, setSelectedGateway] = useState(gateways[0]);
  const [customAmount, setCustomAmount] = useState("");
  const [amountError, setAmountError] = useState("");
  const [showQrModal, setShowQrModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [selectedUpi, setSelectedUpi] = useState("");
  const [cardFlipped, setCardFlipped] = useState(false);

  const amount = parseFloat(customAmount) || 0;

  const amountValidationError = useMemo(() => {
    if (amount > 0 && amount % 1000 === 0) {
      return "INVALID AMOUNT, AMOUNT SHOULD NOT BE MULTIPLE OF 1000";
    }
    return "";
  }, [amount]);

  const fee = useMemo(() => (amount * selectedGateway.fee) / 100, [amount, selectedGateway]);
  const total = useMemo(() => amount + fee, [amount, fee]);
  const settlement = useMemo(() => amount, [amount]);

  const handleQuickAmount = (val: number) => {
    setCustomAmount(val.toString());
    setAmountError(val % 1000 === 0 ? "INVALID AMOUNT, AMOUNT SHOULD NOT BE MULTIPLE OF 1000" : "");
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    setCustomAmount(val);
    if (parseFloat(val) > 0 && parseFloat(val) % 1000 === 0) {
      setAmountError("INVALID AMOUNT, AMOUNT SHOULD NOT BE MULTIPLE OF 1000");
    } else {
      setAmountError("");
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="space-y-6 p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4"
      >
        <motion.button
          whileHover={{ x: -4 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate(-1)}
          className="text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </motion.button>
        <div>
          <motion.h1 className="text-3xl font-bold text-white flex items-center gap-3">
            Add Money
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.3 }}
            >
              <Sparkles className="h-5 w-5 text-indigo-400" />
            </motion.div>
          </motion.h1>
          <p className="text-slate-400 mt-1">Add funds to your wallet</p>
        </div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <div className="lg:col-span-2 space-y-6">
          <motion.div variants={itemVariants}>
            <Card className="relative overflow-hidden border border-slate-800/50 bg-slate-900/80 backdrop-blur-xl shadow-2xl shadow-indigo-500/5">
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl" />
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Banknote className="h-5 w-5 text-indigo-400" />
                  Enter Amount
                </CardTitle>
                <CardDescription>Choose a quick amount or enter a custom amount</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 relative">
                <div className="flex flex-wrap gap-2">
                  {quickAmounts.map((amt, i) => (
                    <motion.button
                      key={amt}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.05 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleQuickAmount(amt)}
                      className={cn(
                        "px-5 py-2.5 rounded-lg text-sm font-medium border transition-all relative overflow-hidden",
                        parseFloat(customAmount) === amt
                          ? "border-indigo-500 bg-indigo-500/20 text-indigo-300 shadow-lg shadow-indigo-500/10"
                          : "border-slate-700 bg-slate-800/60 text-slate-300 hover:border-slate-600"
                      )}
                    >
                      {parseFloat(customAmount) === amt && (
                        <motion.div
                          layoutId="amountPill"
                          className="absolute inset-0 bg-indigo-500/10"
                        />
                      )}
                      ₹{amt.toLocaleString()}
                    </motion.button>
                  ))}
                </div>

                <div className="relative">
                  <motion.div
                    animate={{
                      scale: isFocused ? 1.02 : 1,
                      borderColor: isFocused ? "rgb(99,102,241)" : "rgb(51,65,85)",
                    }}
                    className={cn(
                      "relative rounded-xl border bg-slate-800/60 transition-all",
                      isFocused ? "border-indigo-500 shadow-lg shadow-indigo-500/10" : "border-slate-700"
                    )}
                  >
                    <motion.span
                      animate={{ scale: amount > 0 ? [1, 1.1, 1] : 1 }}
                      transition={{ duration: 0.3 }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-400 text-lg font-bold"
                    >
                      ₹
                    </motion.span>
                    <input
                      value={customAmount}
                      onChange={handleCustomAmountChange}
                      onFocus={() => setIsFocused(true)}
                      onBlur={() => setIsFocused(false)}
                      placeholder="Enter custom amount"
                      className="w-full pl-10 h-14 text-2xl font-bold bg-transparent border-0 text-white placeholder:text-slate-600 focus:outline-none focus:ring-0"
                    />
                  </motion.div>
                  {amount > 0 && (
                    <motion.div
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                    >
                      <Badge variant="outline" className="text-emerald-400 border-emerald-500/30 bg-emerald-500/10">
                        <Check className="h-3 w-3 mr-1" />
                        Valid
                      </Badge>
                    </motion.div>
                  )}
                </div>

                <AnimatePresence>
                  {(amountError || amountValidationError) && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, y: -10 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -10 }}
                      className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20"
                    >
                      <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
                      <p className="text-sm text-red-400">{amountError || amountValidationError}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="border border-slate-800/50 bg-slate-900/80 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Shield className="h-5 w-5 text-indigo-400" />
                  Select Payment Gateway
                </CardTitle>
                <CardDescription>Choose your preferred payment gateway</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {gateways.map((gw) => (
                    <motion.button
                      key={gw.id}
                      layout
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => setSelectedGateway(gw)}
                      className={cn(
                        "w-full flex items-center justify-between p-4 rounded-xl border transition-all relative",
                        selectedGateway.id === gw.id
                          ? "border-indigo-500 bg-indigo-500/10 shadow-lg shadow-indigo-500/5"
                          : "border-slate-700/50 bg-slate-800/40 hover:border-slate-600 hover:bg-slate-800/60"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <motion.div
                          animate={{
                            scale: selectedGateway.id === gw.id ? [1, 1.2, 1] : 1,
                          }}
                          transition={{ duration: 0.3 }}
                          className={cn(
                            "h-12 w-12 rounded-xl flex items-center justify-center transition-all",
                            selectedGateway.id === gw.id
                              ? "bg-indigo-500/20 ring-2 ring-indigo-500/30"
                              : "bg-slate-700/50"
                          )}
                        >
                          <div
                            className={cn(
                              "h-5 w-5 rounded-full border-2 flex items-center justify-center transition-all",
                              selectedGateway.id === gw.id
                                ? "border-indigo-400 bg-indigo-400"
                                : "border-slate-500"
                            )}
                          >
                            {selectedGateway.id === gw.id && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring" }}
                                className="h-2 w-2 rounded-full bg-white"
                              />
                            )}
                          </div>
                        </motion.div>
                        <div className="text-left">
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium text-white">{gw.name}</p>
                            {gw.popular && (
                              <Badge className="text-[10px] h-5 bg-amber-500/20 text-amber-400 border-amber-500/30">
                                <Star className="h-2.5 w-2.5 mr-0.5" />
                                Popular
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-slate-500">Min: ₹{gw.min} | Max: ₹{gw.max.toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-xs font-mono",
                            selectedGateway.id === gw.id
                              ? "text-indigo-400 border-indigo-500/30 bg-indigo-500/5"
                              : "text-slate-400 border-slate-700"
                          )}
                        >
                          {gw.fee}% fee
                        </Badge>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="border border-slate-800/50 bg-slate-900/80 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-indigo-400" />
                  Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="upi">
                  <TabsList className="bg-slate-800/60 border border-slate-700/50 w-full p-1">
                    <TabsTrigger value="upi" className="flex-1 text-slate-400 data-[state=active]:text-white data-[state=active]:bg-slate-700 data-[state=active]:shadow-lg transition-all">
                      <Smartphone className="h-4 w-4 mr-2" />
                      UPI
                    </TabsTrigger>
                    <TabsTrigger value="card" className="flex-1 text-slate-400 data-[state=active]:text-white data-[state=active]:bg-slate-700 data-[state=active]:shadow-lg transition-all">
                      <CreditCard className="h-4 w-4 mr-2" />
                      Card
                    </TabsTrigger>
                    <TabsTrigger value="netbanking" className="flex-1 text-slate-400 data-[state=active]:text-white data-[state=active]:bg-slate-700 data-[state=active]:shadow-lg transition-all">
                      <Building2 className="h-4 w-4 mr-2" />
                      Net Banking
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="upi" className="mt-4 space-y-3">
                    <div className="relative">
                      <motion.div
                        animate={{ borderColor: selectedUpi ? "rgb(16,185,129)" : "rgb(51,65,85)" }}
                        className="rounded-xl border bg-slate-800/60"
                      >
                        <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
                        <input
                          placeholder="Enter UPI ID (e.g. name@upi)"
                          value={selectedUpi}
                          onChange={(e) => setSelectedUpi(e.target.value)}
                          className="w-full pl-10 h-12 bg-transparent border-0 text-white placeholder:text-slate-500 focus:outline-none focus:ring-0"
                        />
                      </motion.div>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {["6234567890@ybl", "Name@paytm", "Name@axl"].map((upi) => (
                        <motion.button
                          key={upi}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setSelectedUpi(upi)}
                          className={cn(
                            "p-2.5 rounded-xl bg-slate-800/60 border text-xs text-slate-300 transition-all",
                            selectedUpi === upi
                              ? "border-indigo-500 bg-indigo-500/10 text-indigo-300"
                              : "border-slate-700 hover:border-slate-600"
                          )}
                        >
                          {upi}
                        </motion.button>
                      ))}
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setShowQrModal(true)}
                      className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border border-dashed border-slate-700 text-slate-400 hover:text-indigo-400 hover:border-indigo-500/50 transition-all bg-slate-800/30"
                    >
                      <QrCode className="h-4 w-4" />
                      Pay via QR Code
                    </motion.button>
                  </TabsContent>

                  <TabsContent value="card" className="mt-4 space-y-3">
                    <motion.div
                      initial={false}
                      animate={{ rotateY: cardFlipped ? 180 : 0 }}
                      className="relative"
                    >
                      <div className="h-44 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 p-5 flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                          <motion.div
                            animate={{ rotate: [0, -10, 10, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            <CreditCard className="h-8 w-8 text-indigo-400" />
                          </motion.div>
                          <Badge variant="outline" className="text-slate-400 border-slate-600">
                            Credit
                          </Badge>
                        </div>
                        <div>
                          <p className="text-lg tracking-widest text-white font-mono">•••• •••• •••• 4242</p>
                          <div className="flex items-center gap-4 mt-2">
                            <p className="text-xs text-slate-400">VALID THRU 12/28</p>
                            <p className="text-xs text-slate-400">CVV •••</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                    <div className="space-y-2">
                      <input
                        placeholder="Cardholder Name"
                        className="w-full h-12 px-4 rounded-xl bg-slate-800/60 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-all"
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          placeholder="MM/YY"
                          className="h-12 px-4 rounded-xl bg-slate-800/60 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-all"
                        />
                        <input
                          placeholder="CVV"
                          type="password"
                          maxLength={3}
                          onFocus={() => setCardFlipped(true)}
                          onBlur={() => setCardFlipped(false)}
                          className="h-12 px-4 rounded-xl bg-slate-800/60 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-all"
                        />
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="netbanking" className="mt-4 space-y-2">
                    <div className="grid grid-cols-1 gap-2">
                      {[
                        { name: "State Bank of India", icon: "SBI", color: "from-blue-600 to-blue-700" },
                        { name: "HDFC Bank", icon: "HDFC", color: "from-slate-700 to-slate-800" },
                        { name: "ICICI Bank", icon: "ICICI", color: "from-cyan-600 to-cyan-700" },
                        { name: "Axis Bank", icon: "AXIS", color: "from-purple-600 to-purple-700" },
                        { name: "Other Banks", icon: "•••", color: "from-slate-600 to-slate-700" },
                      ].map((bank, i) => (
                        <motion.button
                          key={bank.name}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                          whileHover={{ x: 4 }}
                          whileTap={{ scale: 0.99 }}
                          className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/60 border border-slate-700 text-sm text-slate-300 text-left hover:border-slate-600 transition-all"
                        >
                          <div className={cn("h-10 w-10 rounded-lg bg-gradient-to-br flex items-center justify-center text-white text-xs font-bold", bank.color)}>
                            {bank.icon}
                          </div>
                          <span>{bank.name}</span>
                          <ChevronRight className="h-4 w-4 text-slate-600 ml-auto" />
                        </motion.button>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <div className="space-y-6">
          <motion.div variants={itemVariants}>
            <Card className="border border-slate-800/50 bg-slate-900/80 backdrop-blur-xl sticky top-6 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-purple-500/5" />
              <CardHeader className="relative">
                <CardTitle className="text-white flex items-center gap-2">
                  <Info className="h-4 w-4 text-indigo-400" />
                  Fee Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 relative">
                <div className="flex items-center justify-between py-2 px-3 rounded-lg bg-slate-800/40">
                  <span className="text-sm text-slate-400">Gateway</span>
                  <Badge variant="outline" className="text-indigo-400 border-indigo-500/30 bg-indigo-500/5">
                    {selectedGateway.name}
                  </Badge>
                </div>
                <div className="space-y-3">
                  <motion.div
                    className="flex items-center justify-between"
                    animate={{ opacity: amount > 0 ? 1 : 0.5 }}
                  >
                    <span className="text-sm text-slate-400">Amount</span>
                    <motion.span
                      key={amount}
                      initial={{ scale: 1.2, color: "#818cf8" }}
                      animate={{ scale: 1, color: "#ffffff" }}
                      className="text-sm font-medium text-white"
                    >
                      ₹{amount.toLocaleString()}
                    </motion.span>
                  </motion.div>
                  <motion.div
                    className="flex items-center justify-between"
                    animate={{ opacity: amount > 0 ? 1 : 0.5 }}
                  >
                    <span className="text-sm text-slate-400">Fee ({selectedGateway.fee}%)</span>
                    <motion.span
                      key={fee}
                      initial={{ scale: 1.2, color: "#fbbf24" }}
                      animate={{ scale: 1, color: "#f59e0b" }}
                      className="text-sm font-medium text-amber-400"
                    >
                      +₹{fee.toFixed(2)}
                    </motion.span>
                  </motion.div>
                  <div className="border-t border-slate-700 pt-3 flex items-center justify-between">
                    <span className="text-sm font-medium text-white">Total Debit</span>
                    <motion.span
                      key={total}
                      initial={{ scale: 1.3 }}
                      animate={{ scale: 1 }}
                      className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400"
                    >
                      ₹{total.toFixed(2)}
                    </motion.span>
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={amount > 0 ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  className="p-4 rounded-xl bg-gradient-to-br from-emerald-500/10 to-green-500/5 border border-emerald-500/20"
                >
                  <div className="flex items-center gap-2 text-xs text-emerald-400 mb-2">
                    <Zap className="h-3.5 w-3.5" />
                    Settlement Preview
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500">You'll receive</span>
                    <motion.span
                      key={settlement}
                      initial={{ scale: 1.2 }}
                      animate={{ scale: 1 }}
                      className="text-sm font-semibold text-emerald-400"
                    >
                      ₹{settlement.toLocaleString()}
                    </motion.span>
                  </div>
                  <motion.div className="mt-2 h-1.5 rounded-full bg-slate-700/50 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(1 - fee / (amount || 1)) * 100}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-green-400"
                    />
                  </motion.div>
                </motion.div>

                <Button
                  disabled={!amount || amount < 100 || !!amountValidationError}
                  onClick={() => { if (amount > 0 && !amountValidationError) setShowQrModal(true); }}
                  className="w-full h-12 text-base font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/20 disabled:shadow-none disabled:opacity-50"
                >
                  <motion.span
                    animate={amount > 0 ? { scale: [1, 1.02, 1] } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="flex items-center gap-2"
                  >
                    Proceed to Pay ₹{(amount || 0).toLocaleString()}
                  </motion.span>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>

      <Dialog open={showQrModal} onOpenChange={setShowQrModal}>
        <DialogContent className="bg-slate-900/95 border-slate-800 backdrop-blur-xl max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-white text-center">Scan to Pay</DialogTitle>
            <DialogDescription className="text-center text-slate-400">
              Scan this QR code with any UPI app
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center gap-4 py-4">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="relative p-4 bg-white rounded-2xl"
            >
              <div className="w-56 h-56 bg-gradient-to-br from-indigo-900 to-purple-900 rounded-xl flex items-center justify-center relative overflow-hidden">
                <div className="grid grid-cols-8 gap-0.5">
                  {Array.from({ length: 64 }).map((_, i) => {
                    const isFilled = ((i * 7 + i * i * 3) % 3) !== 0;
                    return (
                      <div
                        key={i}
                        className={cn(
                          "w-3 h-3 rounded-sm",
                          isFilled ? "bg-indigo-400/60" : "bg-transparent"
                        )}
                      />
                    );
                  })}
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring" }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="h-12 w-12 bg-white rounded-lg flex items-center justify-center">
                    <Wallet className="h-6 w-6 text-indigo-600" />
                  </div>
                </motion.div>
                <ScanLine />
              </div>
            </motion.div>

            <div className="w-full space-y-2">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/60 border border-slate-700">
                <div className="flex flex-col">
                  <span className="text-xs text-slate-500">Amount</span>
                  <span className="text-lg font-bold text-white">₹{amount.toLocaleString()}</span>
                </div>
                <Badge variant="outline" className="text-indigo-400 border-indigo-500/30">
                  {selectedGateway.name}
                </Badge>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/60 border border-slate-700">
                <span className="text-sm text-slate-400">UPI ID</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-white font-mono">pay@upi</span>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleCopy("pay@upi")}
                    className="text-slate-500 hover:text-indigo-400 transition-colors"
                  >
                    {copied ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  </motion.button>
                </div>
              </div>
            </div>

            <motion.p
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-xs text-slate-500 text-center flex items-center gap-1"
            >
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="inline-block"
              >
                ⟳
              </motion.span>
              Waiting for payment confirmation...
            </motion.p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
