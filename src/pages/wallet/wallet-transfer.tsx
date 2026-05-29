import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Send,
  Phone,
  IndianRupee,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Copy,
  Download,
  User,
  Check,
  Sparkles,
  PartyPopper,
  Banknote,
  Clock,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const steps = [
  { id: "form", label: "Details", icon: User },
  { id: "otp", label: "Verify", icon: ShieldCheck },
  { id: "success", label: "Done", icon: CheckCircle2 },
];

function FloatingLabelInput({
  label,
  icon: Icon,
  value,
  onChange,
  placeholder,
  maxLength,
  error,
  type = "text",
}: {
  label: string;
  icon: React.ElementType;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  maxLength?: number;
  error?: string;
  type?: string;
}) {
  const [focused, setFocused] = useState(false);
  const floating = focused || value.length > 0;

  return (
    <div className="space-y-1">
      <div className="relative">
        <Icon className={cn(
          "absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 transition-colors z-10",
          floating ? "text-indigo-400" : "text-slate-500"
        )} />
        <motion.div
          animate={{
            borderColor: error
              ? "rgb(239,68,68)"
              : focused
              ? "rgb(99,102,241)"
              : "rgb(51,65,85)",
            boxShadow: focused
              ? "0 0 0 1px rgba(99,102,241,0.3)"
              : "0 0 0 0px transparent",
          }}
          className="rounded-xl border bg-slate-800/60"
        >
          <input
            type={type}
            value={value}
            onChange={onChange}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder={floating ? "" : placeholder}
            maxLength={maxLength}
            className="w-full pl-10 pr-4 h-12 bg-transparent border-0 text-white placeholder:text-slate-500 focus:outline-none focus:ring-0 pt-4"
          />
          <motion.label
            animate={{
              y: floating ? -10 : 0,
              scale: floating ? 0.75 : 1,
              color: focused ? "rgb(99,102,241)" : "rgb(100,116,139)",
            }}
            className="absolute left-10 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none origin-left"
          >
            {label}
          </motion.label>
        </motion.div>
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="text-sm text-red-400 flex items-center gap-1"
          >
            <AlertCircle className="h-3.5 w-3.5" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const confettiPieces = Array.from({ length: 20 }, (_, i) => {
  const seed = i * 7 + i * i * 3;
  return {
    x: `${(seed * 13) % 100}%`,
    y: `${(seed * 7) % 100}%`,
    rotate: (seed * 11) % 720,
    duration: 2 + ((seed * 3) % 20) / 10,
    delay: ((seed * 5) % 50) / 100,
    color: ["#6366f1", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981", "#3b82f6"][(seed * 17) % 6],
  };
});

function ConfettiEffect() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {confettiPieces.map((piece, i) => (
        <motion.div
          key={i}
          initial={{
            x: "50%",
            y: "50%",
            scale: 0,
            opacity: 1,
          }}
          animate={{
            x: piece.x,
            y: piece.y,
            scale: [0, 1, 0.5],
            opacity: [1, 1, 0],
            rotate: piece.rotate,
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: "easeOut",
          }}
          className="absolute"
        >
          <div className="h-3 w-3 rounded-sm" style={{ backgroundColor: piece.color }} />
        </motion.div>
      ))}
    </div>
  );
}

function OtpBox({ value, onChange, onKeyDown, autoFocus }: {
  value: string;
  onChange: (v: string) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  autoFocus?: boolean;
}) {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus) ref.current?.focus();
  }, [autoFocus]);

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      animate={{
        borderColor: value ? "rgb(99,102,241)" : "rgb(51,65,85)",
        boxShadow: value ? "0 0 0 2px rgba(99,102,241,0.3)" : "0 0 0 0px transparent",
      }}
      className="h-14 w-12 rounded-xl border bg-slate-800/60 flex items-center justify-center"
    >
      <input
        ref={ref}
        type="text"
        inputMode="numeric"
        maxLength={1}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        className="h-full w-full bg-transparent text-center text-xl font-bold text-white focus:outline-none"
      />
    </motion.div>
  );
}

export default function WalletTransferPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<"form" | "otp" | "success">("form");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [mobile, setMobile] = useState("");
  const [amount, setAmount] = useState("");
  const [remarks, setRemarks] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [txnId] = useState(() => `TXN${Date.now().toString(36).toUpperCase()}`);

  const validateForm = () => {
    const errs: Record<string, string> = {};
    if (!/^[6-9]\d{9}$/.test(mobile)) errs.mobile = "Enter a valid 10-digit mobile number";
    const amt = parseFloat(amount);
    if (!amount || isNaN(amt) || amt < 1 || amt > 100000) errs.amount = "Amount must be between ₹1 and ₹1,00,000";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const onSubmit = () => {
    if (validateForm()) setStep("otp");
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(0, 1);
    setOtp(newOtp);
    if (value && index < 5) {
      const nextInput = document.querySelector<HTMLInputElement>(`[data-otp="${index + 1}"]`);
      nextInput?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.querySelector<HTMLInputElement>(`[data-otp="${index - 1}"]`);
      prevInput?.focus();
    }
  };

  const handleVerifyOtp = async () => {
    setIsProcessing(true);
    await new Promise((r) => setTimeout(r, 2000));
    setIsProcessing(false);
    setStep("success");
  };

  const userInitial = mobile ? mobile.slice(0, 2) : "??";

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
          <h1 className="text-3xl font-bold text-white">Wallet Transfer</h1>
          <p className="text-slate-400 mt-1">Send money to another wallet user</p>
        </div>
      </motion.div>

      <div className="flex items-center justify-center mb-8">
        {steps.map((s, i) => {
          const stepIdx = steps.findIndex((st) => st.id === step);
          const isActive = step === s.id;
          const isComplete = stepIdx > i;
          const Icon = s.icon;
          return (
            <div key={s.id} className="flex items-center">
              <motion.div
                animate={{
                  scale: isActive ? 1.1 : 1,
                  borderColor: isComplete || isActive ? "rgb(99,102,241)" : "rgb(51,65,85)",
                  backgroundColor: isComplete ? "rgb(99,102,241)" : isActive ? "rgba(99,102,241,0.2)" : "rgb(30,41,59)",
                }}
                className={cn(
                  "h-12 w-12 rounded-full border-2 flex items-center justify-center relative",
                )}
              >
                {isComplete ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring" }}
                  >
                    <Check className="h-5 w-5 text-white" />
                  </motion.div>
                ) : (
                  <Icon className={cn("h-5 w-5", isActive ? "text-indigo-400" : "text-slate-500")} />
                )}
                {isActive && (
                  <motion.div
                    layoutId="stepPulse"
                    className="absolute inset-0 rounded-full border-2 border-indigo-400"
                    animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </motion.div>
              <motion.span
                animate={{
                  color: isComplete || isActive ? "#e2e8f0" : "#64748b",
                }}
                className="text-xs font-medium ml-2"
              >
                {s.label}
              </motion.span>
              {i < steps.length - 1 && (
                <motion.div
                  animate={{
                    backgroundColor: isComplete ? "rgb(99,102,241)" : "rgb(51,65,85)",
                  }}
                  className="h-0.5 w-16 mx-3 rounded-full"
                />
              )}
            </div>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {step === "form" && (
          <motion.div
            key="form"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="max-w-2xl mx-auto"
          >
            <Card className="border border-slate-800/50 bg-slate-900/80 backdrop-blur-xl overflow-hidden">
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl" />
              <CardHeader>
                <CardTitle className="text-white">Transfer Details</CardTitle>
                <CardDescription>Enter the recipient's details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5 relative">
                <FloatingLabelInput
                  label="Mobile Number"
                  icon={Phone}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/[^0-9]/g, "").slice(0, 10))}
                  placeholder="Enter 10-digit mobile number"
                  maxLength={10}
                  error={errors.mobile}
                />

                <FloatingLabelInput
                  label="Amount"
                  icon={IndianRupee}
                  value={amount}
                  onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
                  placeholder="Enter amount"
                  error={errors.amount}
                />

                <FloatingLabelInput
                  label="Remarks (Optional)"
                  icon={MessageSquare}
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value.slice(0, 50))}
                  placeholder="What's this for?"
                  maxLength={50}
                />
                <p className="text-xs text-slate-500 text-right -mt-3">{remarks.length}/50</p>

                <AnimatePresence>
                  {mobile.length === 10 && parseFloat(amount) > 0 && !errors.mobile && !errors.amount && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, y: -10 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -10 }}
                      className="p-4 rounded-xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20"
                    >
                      <p className="text-xs text-indigo-400 mb-3 flex items-center gap-1">
                        <Sparkles className="h-3 w-3" />
                        Transfer Summary
                      </p>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-slate-400">Recipient</span>
                        <span className="text-sm font-medium text-white flex items-center gap-2">
                          <div className="h-6 w-6 rounded-full bg-indigo-500/20 flex items-center justify-center">
                            <span className="text-[10px] font-bold text-indigo-400">{userInitial}</span>
                          </div>
                          +91 {mobile}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-400">Amount</span>
                        <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                          ₹{parseFloat(amount).toLocaleString()}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <Button
                  onClick={onSubmit}
                  className="w-full h-12 text-base font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/20"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Continue to Send
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {step === "otp" && (
          <motion.div
            key="otp"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="max-w-md mx-auto"
          >
            <Card className="border border-slate-800/50 bg-slate-900/80 backdrop-blur-xl">
              <CardHeader className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.1 }}
                  className="mx-auto mb-4 h-16 w-16 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center"
                >
                  <ShieldCheck className="h-8 w-8 text-indigo-400" />
                </motion.div>
                <CardTitle className="text-white text-xl">Verify Transfer</CardTitle>
                <CardDescription>
                  Enter the OTP sent to <span className="text-indigo-400">+91 {mobile}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex justify-center gap-2">
                  {otp.map((digit, index) => (
                    <OtpBox
                      key={index}
                      value={digit}
                      autoFocus={index === 0}
                      onChange={(v) => handleOtpChange(index, v)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                    />
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="p-4 rounded-xl bg-slate-800/60 border border-slate-700"
                >
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Amount</span>
                    <span className="text-white font-bold">₹{parseFloat(amount).toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-2">
                    <span className="text-slate-400">To</span>
                    <span className="text-white">+91 {mobile}</span>
                  </div>
                </motion.div>

                <Button
                  onClick={handleVerifyOtp}
                  disabled={otp.join("").length !== 6 || isProcessing}
                  className="w-full h-12 text-base font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/20 disabled:shadow-none disabled:opacity-50"
                >
                  {isProcessing ? (
                    <span className="flex items-center gap-2">
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                        className="inline-block h-5 w-5 border-2 border-white/30 border-t-white rounded-full"
                      />
                      Processing...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4" />
                      Verify & Send
                    </span>
                  )}
                </Button>

                <motion.button
                  whileHover={{ x: -2 }}
                  onClick={() => setStep("form")}
                  className="w-full text-center text-sm text-slate-500 hover:text-slate-300 transition-colors"
                >
                  ← Change details
                </motion.button>

                <p className="text-center text-xs text-slate-600">
                  Didn't receive OTP?{" "}
                  <button className="text-indigo-400 hover:text-indigo-300 transition-colors">
                    Resend
                  </button>
                </p>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {step === "success" && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="max-w-md mx-auto"
          >
            <Card className="relative border border-slate-800/50 bg-slate-900/80 backdrop-blur-xl overflow-hidden">
              <ConfettiEffect />
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-green-500/10 rounded-full blur-3xl" />
              <CardContent className="text-center py-8 space-y-6 relative">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.2, stiffness: 200 }}
                  className="mx-auto h-28 w-28 rounded-full bg-gradient-to-br from-emerald-500/20 to-green-500/20 flex items-center justify-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4, type: "spring" }}
                  >
                    <CheckCircle2 className="h-14 w-14 text-emerald-400" />
                  </motion.div>
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-emerald-400/30"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.div>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <h2 className="text-2xl font-bold text-white mb-1">Transfer Successful!</h2>
                  <p className="text-slate-400 flex items-center justify-center gap-1">
                    <PartyPopper className="h-4 w-4 text-indigo-400" />
                    Money sent successfully
                    <PartyPopper className="h-4 w-4 text-indigo-400" />
                  </p>
                </motion.div>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="p-6 rounded-2xl bg-slate-800/60 border border-slate-700/50 backdrop-blur-sm space-y-4 text-left"
                >
                  <h3 className="text-xs text-slate-500 uppercase tracking-wider flex items-center gap-2">
                    <Banknote className="h-3.5 w-3.5 text-indigo-400" />
                    Transaction Receipt
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">From</span>
                    <span className="text-sm text-white font-medium">My Wallet</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">To</span>
                    <span className="text-sm text-white font-medium flex items-center gap-2">
                      <div className="h-6 w-6 rounded-full bg-indigo-500/20 flex items-center justify-center">
                        <span className="text-[10px] font-bold text-indigo-400">{userInitial}</span>
                      </div>
                      +91 {mobile}
                    </span>
                  </div>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.6 }}
                    className="h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent"
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">Amount</span>
                    <motion.span
                      initial={{ scale: 1.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.5, type: "spring" }}
                      className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-400"
                    >
                      ₹{parseFloat(amount).toLocaleString()}
                    </motion.span>
                  </div>
                  {remarks && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-400">Remarks</span>
                      <span className="text-sm text-slate-300">{remarks}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">Transaction ID</span>
                    <span className="text-xs font-mono text-slate-300 flex items-center gap-1">
                      {txnId}
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => navigator.clipboard.writeText(txnId)}
                        className="text-slate-500 hover:text-slate-300 transition-colors"
                      >
                        <Copy className="h-3 w-3" />
                      </motion.button>
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">Date</span>
                    <span className="text-sm text-slate-300 flex items-center gap-1">
                      <Clock className="h-3 w-3 text-slate-500" />
                      {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex gap-3"
                >
                  <Button
                    onClick={() => navigate("/wallet")}
                    className="flex-1 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/20"
                  >
                    Back to Wallet
                  </Button>
                  <Button
                    variant="outline"
                    className="h-12 border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-slate-300"
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
