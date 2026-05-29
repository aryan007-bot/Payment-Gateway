import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Fingerprint,
  Usb,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  Power,
  Plug,
  Activity,
  XCircle,
  Shield,
  Signal,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface DeviceLog {
  time: string;
  message: string;
  type: "info" | "success" | "error";
}

export default function AepsPage() {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const [fingerCaptured, setFingerCaptured] = useState(false);
  const [logs, setLogs] = useState<DeviceLog[]>([
    { time: new Date().toLocaleTimeString(), message: "Fingerprint module initialized", type: "info" },
    { time: new Date().toLocaleTimeString(), message: "Waiting for device connection...", type: "info" },
  ]);

  const addLog = (message: string, type: DeviceLog["type"]) => {
    setLogs((prev) => [
      ...prev,
      { time: new Date().toLocaleTimeString(), message, type },
    ]);
  };

  const handleConnect = async () => {
    setIsConnecting(true);
    addLog("Attempting to connect to fingerprint device...", "info");
    await new Promise((r) => setTimeout(r, 2000));
    setIsConnecting(false);
    setIsConnected(true);
    addLog("Device connected successfully", "success");
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setFingerCaptured(false);
    addLog("Device disconnected", "error");
  };

  const handleCapture = async () => {
    setIsCapturing(true);
    addLog("Place finger on the scanner...", "info");
    await new Promise((r) => setTimeout(r, 3000));
    setIsCapturing(false);
    setFingerCaptured(true);
    addLog("Fingerprint captured successfully", "success");
  };

  return (
    <div className="space-y-6 p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-foreground">AEPS</h1>
        <p className="text-muted-foreground mt-1">Aadhaar Enabled Payment System</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="glow-card border-border bg-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-card-foreground">Device Status</CardTitle>
                    <CardDescription>Fingerprint scanner connection</CardDescription>
                  </div>
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-sm px-4 py-1.5",
                      isConnected
                        ? "text-emerald-500 border-emerald-500/30 bg-emerald-500/10"
                        : "text-red-500 border-red-500/30 bg-red-500/10"
                    )}
                  >
                    {isConnected ? (
                      <span className="flex items-center gap-1.5">
                        <span className="relative flex h-2.5 w-2.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                        </span>
                        Connected
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5">
                        <XCircle className="h-3.5 w-3.5" />
                        No devices found
                      </span>
                    )}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-center py-8">
                  <motion.div
                    animate={
                      isCapturing
                        ? { scale: [1, 1.1, 1], opacity: [1, 0.7, 1] }
                        : fingerCaptured
                        ? { scale: 1 }
                        : { scale: 1 }
                    }
                    transition={
                      isCapturing
                        ? { repeat: Infinity, duration: 1.5 }
                        : { duration: 0.3 }
                    }
                    className={cn(
                      "relative h-32 w-32 rounded-full flex items-center justify-center shine",
                      fingerCaptured
                        ? "bg-emerald-500/20"
                        : isCapturing
                        ? "bg-indigo-500/20"
                        : isConnected
                        ? "bg-card"
                        : "bg-muted"
                    )}
                  >
                    {isCapturing && (
                      <motion.div
                        className="absolute inset-0 rounded-full border-2 border-indigo-400"
                        animate={{
                          scale: [1, 1.4],
                          opacity: [0.5, 0],
                        }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                      />
                    )}
                    {isConnecting && (
                      <>
                        {[1, 2, 3].map((i) => (
                          <motion.div
                            key={i}
                            className="absolute inset-0 rounded-full border border-indigo-400/30"
                            animate={{
                              scale: [1, 1.3 + i * 0.1],
                              opacity: [0.4, 0],
                            }}
                            transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
                          />
                        ))}
                      </>
                    )}
                    <Fingerprint
                      className={cn(
                        "h-16 w-16",
                        fingerCaptured
                          ? "text-emerald-400"
                          : isCapturing
                          ? "text-indigo-400"
                          : isConnected
                          ? "text-muted-foreground"
                          : "text-muted-foreground/50"
                      )}
                    />
                    {fingerCaptured && (
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-emerald-500 flex items-center justify-center"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-white" />
                      </motion.div>
                    )}
                  </motion.div>
                </div>

                <div className="flex flex-wrap gap-3">
                  {!isConnected ? (
                    <Button
                      onClick={handleConnect}
                      disabled={isConnecting}
                      className="flex-1 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/20"
                    >
                      {isConnecting ? (
                        <span className="flex items-center gap-2">
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                            className="inline-block h-4 w-4 border-2 border-white/30 border-t-white rounded-full"
                          />
                          Connecting...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <Plug className="h-4 w-4" />
                          Connect Device
                        </span>
                      )}
                    </Button>
                  ) : (
                    <>
                      <Button
                        onClick={handleCapture}
                        disabled={isCapturing || fingerCaptured}
                        className="flex-1 h-12 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white shadow-lg shadow-emerald-500/20"
                      >
                        {isCapturing ? (
                          <span className="flex items-center gap-2">
                            <motion.span
                              animate={{ rotate: 360 }}
                              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                              className="inline-block h-4 w-4 border-2 border-white/30 border-t-white rounded-full"
                            />
                            Scanning...
                          </span>
                        ) : fingerCaptured ? (
                          <span className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4" />
                            Captured
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                            <Fingerprint className="h-4 w-4" />
                            Capture Fingerprint
                          </span>
                        )}
                      </Button>
                      <Button
                        onClick={handleDisconnect}
                        variant="outline"
                        className="h-12 border-red-500/30 text-red-500 hover:bg-red-500/10"
                      >
                        <Power className="h-4 w-4" />
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="glow-card border-border bg-card">
              <CardHeader>
                <CardTitle className="text-card-foreground flex items-center gap-2">
                  <Activity className="h-4 w-4 text-indigo-400" />
                  Device Logs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                  <AnimatePresence>
                    {logs.map((log, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={cn(
                          "flex items-center gap-3 p-2.5 rounded-lg text-sm",
                          log.type === "error" && "bg-destructive/10",
                          log.type === "success" && "bg-emerald-500/10",
                          log.type === "info" && "bg-muted"
                        )}
                      >
                        <span className={cn(
                          "shrink-0 flex items-center justify-center h-6 w-6 rounded-full",
                          log.type === "error" && "bg-destructive/20",
                          log.type === "success" && "bg-emerald-500/20",
                          log.type === "info" && "bg-muted-foreground/10",
                        )}>
                          {log.type === "error" && <XCircle className="h-3 w-3 text-destructive" />}
                          {log.type === "success" && <CheckCircle2 className="h-3 w-3 text-emerald-400" />}
                          {log.type === "info" && <Activity className="h-3 w-3 text-muted-foreground" />}
                        </span>
                        <span className="text-xs text-muted-foreground font-mono">{log.time}</span>
                        <span className={cn(
                          "text-xs font-medium",
                          log.type === "error" && "text-destructive",
                          log.type === "success" && "text-emerald-400",
                          log.type === "info" && "text-card-foreground/70"
                        )}>
                          {log.message}
                        </span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
          className="space-y-4"
        >
          <Card className="glow-card border-border bg-card">
            <CardHeader>
              <CardTitle className="text-card-foreground text-sm flex items-center gap-2">
                <Shield className="h-4 w-4 text-indigo-400" />
                Transaction Types
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { label: "Balance Enquiry", fee: "₹0", icon: Activity },
                { label: "Cash Withdrawal", fee: "1%", icon: Usb },
                { label: "Mini Statement", fee: "₹5", icon: FileText },
                { label: "Aadhaar Pay", fee: "0.5%", icon: Signal },
              ].map((item) => (
                <div
                  key={item.label}
                  className="hover-card flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-4 w-4 text-indigo-400" />
                    <span className="text-sm text-card-foreground/80">{item.label}</span>
                  </div>
                  <Badge variant="outline" className="text-xs text-muted-foreground border-border">
                    {item.fee}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="glow-card border-border bg-card">
            <CardHeader>
              <CardTitle className="text-card-foreground text-sm">Quick Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between items-center p-2 rounded-lg bg-muted/30">
                <span className="text-muted-foreground">Device Status</span>
                <span className={cn("font-medium flex items-center gap-1.5", isConnected ? "text-emerald-400" : "text-red-400")}>
                  <span className={cn("h-1.5 w-1.5 rounded-full", isConnected ? "bg-emerald-400" : "bg-red-400")} />
                  {isConnected ? "Online" : "Offline"}
                </span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-muted/30">
                <span className="text-muted-foreground">Scanner</span>
                <span className="text-card-foreground font-medium">Morpho MSO1300</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-muted/30">
                <span className="text-muted-foreground">Firmware</span>
                <span className="text-card-foreground font-medium">v2.4.1</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
