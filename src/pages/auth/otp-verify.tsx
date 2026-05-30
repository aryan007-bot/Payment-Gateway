import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Smartphone, ShieldCheck, AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const otpSchema = z.object({
  otp: z.string().length(6, "OTP must be 6 digits").regex(/^\d{6}$/, "Only digits allowed"),
});

type OtpFormData = z.infer<typeof otpSchema>;

export default function OtpVerifyPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const mobile = (location.state as { mobile?: string })?.mobile || "XXXXXXXXXX";

  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [error, setError] = useState("");

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const {
    handleSubmit,
    setValue,
  } = useForm<OtpFormData>({
    resolver: zodResolver(otpSchema),
  });

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    }
    if (timer === 0) {
      const id = setTimeout(() => setCanResend(true), 0);
      return () => clearTimeout(id);
    }
  }, [timer]);

  const handleOtpChange = useCallback(
    (index: number, value: string) => {
      if (!/^\d*$/.test(value)) return;
      const newOtp = [...otp];
      newOtp[index] = value.slice(0, 1);
      setOtp(newOtp);
      setValue("otp", newOtp.join(""));
      setError("");
      if (value && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    },
    [otp, setValue]
  );

  const handleKeyDown = useCallback(
    (index: number, e: React.KeyboardEvent) => {
      if (e.key === "Backspace" && !otp[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    },
    [otp]
  );

  const handlePaste = useCallback(
    (e: React.ClipboardEvent) => {
      e.preventDefault();
      const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
      if (pasted.length !== 6) return;
      const newOtp = pasted.split("");
      setOtp(newOtp);
      setValue("otp", pasted);
      inputRefs.current[5]?.focus();
    },
    [setValue]
  );

  const onSubmit = async () => {
    setIsVerifying(true);
    setError("");
    await new Promise((r) => setTimeout(r, 1500));
    setIsVerifying(false);
    setIsVerified(true);
    setTimeout(() => navigate("/dashboard"), 800);
  };

  const handleResend = () => {
    if (!canResend) return;
    setTimer(30);
    setCanResend(false);
    setOtp(["", "", "", "", "", ""]);
    setValue("otp", "");
    setError("");
    inputRefs.current[0]?.focus();
  };

  const progress = 1 - timer / 30;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-4 relative overflow-hidden">
      <div className="absolute inset-0" style={{
        backgroundImage: `
          radial-gradient(circle at 20% 30%, rgba(99,102,241,0.06) 0%, transparent 50%),
          radial-gradient(circle at 80% 70%, rgba(139,92,246,0.06) 0%, transparent 50%)
        `,
      }} />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md relative z-10"
      >
        <Card className="border border-slate-800/50 bg-slate-900/60 backdrop-blur-xl shadow-2xl shadow-indigo-500/5">
          <CardHeader className="text-center pb-2 relative">
            <motion.button
              whileHover={{ x: -4 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(-1)}
              className="absolute left-4 top-4 text-slate-400 hover:text-white transition-colors rounded-lg p-1.5 hover:bg-slate-800/60"
            >
              <ArrowLeft className="h-5 w-5" />
            </motion.button>

            <AnimatePresence mode="wait">
              {isVerified ? (
                <motion.div
                  key="verified"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="mx-auto mb-4 h-16 w-16 rounded-full bg-emerald-500/20 flex items-center justify-center"
                >
                  <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                </motion.div>
              ) : (
                <motion.div
                  key="shield"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="mx-auto mb-4 h-16 w-16 rounded-full bg-indigo-500/20 flex items-center justify-center"
                >
                  <ShieldCheck className="h-8 w-8 text-indigo-400" />
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence mode="wait">
              {isVerified ? (
                <motion.div
                  key="verified-text"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <CardTitle className="text-2xl font-bold text-white">Verified!</CardTitle>
                  <CardDescription className="text-emerald-400 mt-2">
                    Your identity has been confirmed
                  </CardDescription>
                </motion.div>
              ) : (
                <motion.div
                  key="verify-text"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <CardTitle className="text-2xl font-bold text-white">Verify OTP</CardTitle>
                  <CardDescription className="text-slate-400 mt-2">
                    Enter the 6-digit code sent to
                  </CardDescription>
                  <div className="flex items-center justify-center gap-2 text-indigo-300 font-medium mt-1">
                    <Smartphone className="h-4 w-4" />
                    <span>{mobile}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardHeader>
          <CardContent>
            <AnimatePresence mode="wait">
              {isVerified ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center py-4"
                >
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 0.6, repeat: Infinity }}
                    className="h-12 w-12 rounded-full bg-emerald-500/20 flex items-center justify-center"
                  >
                    <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                  </motion.div>
                  <p className="text-slate-400 text-sm mt-3">Redirecting to dashboard...</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-6"
                >
                  <div className="flex justify-center gap-2 sm:gap-3" onPaste={handlePaste}>
                    {otp.map((digit, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Input
                          ref={(el) => {
                            inputRefs.current[index] = el;
                          }}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleOtpChange(index, e.target.value)}
                          onKeyDown={(e) => handleKeyDown(index, e)}
                          className={cn(
                            "h-14 w-11 sm:h-16 sm:w-14 text-center text-xl font-bold rounded-xl transition-all duration-200",
                            "bg-slate-800/60 border-slate-700 text-white",
                            "focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20",
                            "hover:border-slate-600",
                            digit
                              ? "border-indigo-500 bg-indigo-500/10 shadow-sm shadow-indigo-500/10"
                              : "border-slate-700",
                            isVerifying && "opacity-50 pointer-events-none"
                          )}
                        />
                      </motion.div>
                    ))}
                  </div>

                  <AnimatePresence>
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-2 text-red-400 text-sm justify-center"
                      >
                        <AlertCircle className="h-4 w-4" />
                        <span>{error}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <Button
                    type="submit"
                    disabled={otp.join("").length !== 6 || isVerifying}
                    className={cn(
                      "w-full h-12 text-base font-semibold rounded-xl transition-all duration-200",
                      "bg-gradient-to-r from-indigo-600 to-purple-600",
                      "hover:from-indigo-500 hover:to-purple-500",
                      "disabled:opacity-40 disabled:cursor-not-allowed",
                      "shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30",
                      "text-white",
                      isVerifying && "opacity-80"
                    )}
                  >
                    {isVerifying ? (
                      <span className="flex items-center gap-2">
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                          className="inline-block h-5 w-5 border-2 border-white/30 border-t-white rounded-full"
                        />
                        Verifying...
                      </span>
                    ) : (
                      "Verify OTP"
                    )}
                  </Button>

                  <div className="text-center">
                    {canResend ? (
                      <motion.button
                        type="button"
                        onClick={handleResend}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors"
                      >
                        Resend OTP
                      </motion.button>
                    ) : (
                      <div className="flex items-center justify-center gap-3 text-slate-500 text-sm">
                        <div className="relative h-8 w-8">
                          <svg className="h-8 w-8 -rotate-90" viewBox="0 0 32 32">
                            <circle
                              cx="16"
                              cy="16"
                              r="14"
                              fill="none"
                              stroke="rgba(99,102,241,0.15)"
                              strokeWidth="3"
                            />
                            <motion.circle
                              cx="16"
                              cy="16"
                              r="14"
                              fill="none"
                              stroke="rgb(99,102,241)"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeDasharray={`${progress * 88} 88`}
                              initial={false}
                            />
                          </svg>
                          <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-slate-400">
                            {timer}
                          </span>
                        </div>
                        <span>Resend in {timer}s</span>
                      </div>
                    )}
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
