import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Lock,
  Globe,
  Smartphone,
  Monitor,
  Clock,
  LogOut,
  AlertTriangle,
  CheckCircle2,
  Key,
  History,
  MapPin,
  Laptop,
  X,
  Fingerprint,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const activeSessions = [
  { id: 1, device: "Chrome on Windows", ip: "103.165.28.236", location: "Mumbai, India", lastActive: "Now", current: true, browser: "Chrome 125", os: "Windows 11" },
  { id: 2, device: "Safari on iPhone", ip: "203.45.67.89", location: "Mumbai, India", lastActive: "2 hrs ago", current: false, browser: "Safari 17", os: "iOS 18" },
];

const loginHistory = [
  { date: "28 May 2026, 10:30 AM", device: "Chrome on Windows", ip: "103.165.28.236", location: "Mumbai, India", status: "success" },
  { date: "28 May 2026, 08:15 AM", device: "Safari on iPhone", ip: "203.45.67.89", location: "Mumbai, India", status: "success" },
  { date: "27 May 2026, 11:45 PM", device: "Chrome on Windows", ip: "103.165.28.236", location: "Mumbai, India", status: "success" },
  { date: "27 May 2026, 06:20 PM", device: "Unknown Browser", ip: "198.51.100.42", location: "Delhi, India", status: "failed" },
];

export default function SecurityPage() {
  const [showPinModal, setShowPinModal] = useState(false);
  const [showConfirmLogout, setShowConfirmLogout] = useState(false);
  const [currentPin, setCurrentPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [pinError, setPinError] = useState("");
  const [pinSuccess, setPinSuccess] = useState(false);

  const handleChangePin = () => {
    if (newPin.length !== 4 || !/^\d{4}$/.test(newPin)) {
      setPinError("PIN must be 4 digits");
      return;
    }
    if (newPin !== confirmPin) {
      setPinError("PINs do not match");
      return;
    }
    setPinError("");
    setPinSuccess(true);
    setTimeout(() => {
      setShowPinModal(false);
      setPinSuccess(false);
      setCurrentPin("");
      setNewPin("");
      setConfirmPin("");
    }, 1500);
  };

  return (
    <div className="space-y-6 p-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-foreground">Security</h1>
        <p className="text-muted-foreground mt-1">Manage your account security and sessions</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="glow-card border-border bg-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-card-foreground flex items-center gap-2">
                      <Monitor className="h-5 w-5 text-indigo-400" />
                      Active Sessions
                    </CardTitle>
                    <CardDescription>Devices currently logged into your account</CardDescription>
                  </div>
                  <Button
                    onClick={() => setShowConfirmLogout(true)}
                    variant="outline"
                    className="border-red-500/30 text-red-500 hover:bg-red-500/10 text-sm"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout All
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {activeSessions.map((session) => (
                  <motion.div
                    key={session.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={cn(
                      "p-4 rounded-xl border transition-all hover-card",
                      session.current
                        ? "border-indigo-500/30 bg-indigo-500/10"
                        : "border-border bg-muted/50"
                    )}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className={cn(
                          "h-10 w-10 rounded-lg flex items-center justify-center",
                          session.current ? "bg-indigo-500/20" : "bg-muted"
                        )}>
                          <Laptop className={cn("h-5 w-5", session.current ? "text-indigo-400" : "text-muted-foreground")} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium text-card-foreground">{session.device}</p>
                            {session.current && (
                              <Badge className="text-[10px] bg-indigo-500/20 text-indigo-400 border-indigo-500/30">
                                Current
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground flex-wrap">
                            <span className="flex items-center gap-1 bg-muted/50 px-1.5 py-0.5 rounded">
                              <Globe className="h-3 w-3" />
                              {session.ip}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {session.location}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-1.5">
                            <Badge variant="outline" className="text-[9px] text-muted-foreground border-border">
                              {session.browser}
                            </Badge>
                            <Badge variant="outline" className="text-[9px] text-muted-foreground border-border">
                              {session.os}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <span className={cn(
                        "text-xs",
                        session.current ? "text-emerald-400 font-medium" : "text-muted-foreground"
                      )}>
                        {session.current ? (
                          <span className="flex items-center gap-1">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                            </span>
                            Active now
                          </span>
                        ) : session.lastActive}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="glow-card border-border bg-card">
              <CardHeader>
                <CardTitle className="text-card-foreground flex items-center gap-2">
                  <History className="h-5 w-5 text-indigo-400" />
                  Login History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-2 text-muted-foreground font-medium text-xs uppercase tracking-wider">Date & Time</th>
                        <th className="text-left py-3 px-2 text-muted-foreground font-medium text-xs uppercase tracking-wider">Device</th>
                        <th className="text-left py-3 px-2 text-muted-foreground font-medium text-xs uppercase tracking-wider">IP</th>
                        <th className="text-left py-3 px-2 text-muted-foreground font-medium text-xs uppercase tracking-wider">Location</th>
                        <th className="text-center py-3 px-2 text-muted-foreground font-medium text-xs uppercase tracking-wider">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {loginHistory.map((entry, i) => (
                        <motion.tr
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.03 }}
                          className="border-b border-border/50 hover:bg-muted/50 transition-colors cursor-pointer"
                        >
                          <td className="py-3 px-2 text-card-foreground text-xs">{entry.date}</td>
                          <td className="py-3 px-2 text-muted-foreground text-xs">{entry.device}</td>
                          <td className="py-3 px-2 text-muted-foreground font-mono text-xs">{entry.ip}</td>
                          <td className="py-3 px-2 text-muted-foreground text-xs">{entry.location}</td>
                          <td className="py-3 px-2 text-center">
                            <Badge
                              variant="outline"
                              className={cn(
                                "text-[10px]",
                                entry.status === "success"
                                  ? "text-emerald-500 border-emerald-500/30 bg-emerald-500/10"
                                  : "text-red-500 border-red-500/30 bg-red-500/10"
                              )}
                            >
                              <span className={cn(
                                "h-1.5 w-1.5 rounded-full mr-1.5 inline-block",
                                entry.status === "success" ? "bg-emerald-500" : "bg-red-500"
                              )} />
                              {entry.status}
                            </Badge>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <div className="space-y-6">
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <Card className="glow-card border-border bg-card">
              <CardHeader>
                <CardTitle className="text-card-foreground text-sm flex items-center gap-2">
                  <Key className="h-4 w-4 text-indigo-400" />
                  Security PIN
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-border">
                  <Fingerprint className="h-8 w-8 text-indigo-400" />
                  <p className="text-sm text-muted-foreground">Change your 4-digit security PIN used for transactions</p>
                </div>
                <Button
                  onClick={() => setShowPinModal(true)}
                  className="w-full h-11 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/20"
                >
                  <Lock className="h-4 w-4 mr-2" />
                  Change PIN
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <Card className="glow-card border-border bg-card shine">
              <CardHeader>
                <CardTitle className="text-card-foreground text-sm flex items-center gap-2">
                  <Shield className="h-4 w-4 text-emerald-400" />
                  Security Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                {[
                  "Never share your PIN with anyone",
                  "Use strong, unique passwords",
                  "Enable 2-factor authentication",
                  "Review active sessions regularly",
                  "Logout from unused devices",
                ].map((tip, i) => (
                  <div key={i} className="flex items-start gap-2 p-2 rounded-lg bg-muted/30">
                    <Shield className="h-3.5 w-3.5 text-emerald-400 mt-0.5 shrink-0" />
                    <span>{tip}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      <Dialog open={showPinModal} onOpenChange={setShowPinModal}>
        <DialogContent className="bg-card border-border text-card-foreground max-w-sm">
          <DialogHeader>
            <DialogTitle>Change Security PIN</DialogTitle>
            <DialogDescription className="text-muted-foreground">Enter your current and new 4-digit PIN</DialogDescription>
          </DialogHeader>
          {pinSuccess ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6"
            >
              <div className="h-16 w-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="h-8 w-8 text-emerald-400" />
              </div>
              <p className="text-card-foreground font-medium">PIN Changed Successfully</p>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Current PIN</label>
                <Input
                  type="password"
                  maxLength={4}
                  value={currentPin}
                  onChange={(e) => setCurrentPin(e.target.value.replace(/\D/g, ""))}
                  placeholder="Enter current PIN"
                  className="h-11 text-center text-lg tracking-widest bg-muted border-border text-card-foreground placeholder:text-muted-foreground"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">New PIN</label>
                <Input
                  type="password"
                  maxLength={4}
                  value={newPin}
                  onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ""))}
                  placeholder="Enter new 4-digit PIN"
                  className="h-11 text-center text-lg tracking-widest bg-muted border-border text-card-foreground placeholder:text-muted-foreground"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Confirm New PIN</label>
                <Input
                  type="password"
                  maxLength={4}
                  value={confirmPin}
                  onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, ""))}
                  placeholder="Confirm new PIN"
                  className="h-11 text-center text-lg tracking-widest bg-muted border-border text-card-foreground placeholder:text-muted-foreground"
                />
              </div>
              {pinError && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-destructive flex items-center gap-1 bg-destructive/10 p-2 rounded-lg"
                >
                  <AlertTriangle className="h-3.5 w-3.5" />
                  {pinError}
                </motion.p>
              )}
              <Button
                onClick={handleChangePin}
                disabled={!currentPin || !newPin || !confirmPin}
                className="w-full h-11 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/20"
              >
                Update PIN
              </Button>
            </motion.div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={showConfirmLogout} onOpenChange={setShowConfirmLogout}>
        <DialogContent className="bg-card border-border text-card-foreground max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-400" />
              Logout All Devices
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              This will log out all devices except your current session. You may need to log in again on other devices.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setShowConfirmLogout(false)}
              className="flex-1 border-border text-muted-foreground"
            >
              Cancel
            </Button>
            <Button className="flex-1 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white shadow-lg shadow-red-500/20">
              Logout All
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
