import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera,
  Upload,
  Scan,
  Smartphone,
  CreditCard,
  CheckCircle2,
  X,
  Image as ImageIcon,
  Lightbulb,
  Shield,
  QrCodeIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const supportedApps = [
  { name: "GPay", color: "from-blue-600 to-blue-700" },
  { name: "PhonePe", color: "from-purple-600 to-purple-700" },
  { name: "BHIM", color: "from-emerald-600 to-emerald-700" },
  { name: "Paytm", color: "from-cyan-600 to-cyan-700" },
];

export default function QrScannerPage() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setIsScanning(true);
      setTimeout(() => {
        setIsScanning(false);
        setScanned(true);
        stopCamera();
      }, 3000);
    } catch {
      setIsScanning(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsScanning(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setUploadedImage(ev.target?.result as string);
        setTimeout(() => setScanned(true), 1500);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setUploadedImage(ev.target?.result as string);
        setTimeout(() => setScanned(true), 1500);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetScanner = () => {
    setScanned(false);
    setUploadedImage(null);
    stopCamera();
  };

  return (
    <div className="space-y-6 p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-foreground">QR Scanner</h1>
        <p className="text-muted-foreground mt-1">Scan any UPI QR code to pay</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <Card className="glow-card border-border bg-card overflow-hidden">
            <CardContent className="p-0">
              <div className="relative aspect-square max-w-md mx-auto bg-card flex items-center justify-center">
                {uploadedImage ? (
                  <img src={uploadedImage} alt="Uploaded QR" className="w-full h-full object-contain" />
                ) : isScanning ? (
                  <div className="relative w-full h-full">
                    <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64">
                        <div className="absolute inset-0 rounded-2xl">
                          <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-indigo-400 rounded-tl" />
                          <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-indigo-400 rounded-tr" />
                          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-indigo-400 rounded-bl" />
                          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-indigo-400 rounded-br" />
                        </div>
                        <motion.div
                          className="absolute left-3 right-3 h-0.5 bg-gradient-to-r from-transparent via-indigo-400 to-transparent shadow-lg shadow-indigo-400/50"
                          animate={{ top: ["5%", "95%"] }}
                          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                        />
                      </div>
                    </div>
                  </div>
                ) : scanned ? (
                  <div className="flex flex-col items-center justify-center text-center p-8">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className="h-24 w-24 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4 shine"
                    >
                      <CheckCircle2 className="h-12 w-12 text-emerald-400" />
                    </motion.div>
                    <p className="text-card-foreground text-lg font-semibold">QR Code Scanned!</p>
                    <p className="text-muted-foreground text-sm mt-1">Payment link detected</p>
                    <div className="mt-4 p-4 rounded-xl bg-muted/50 border border-border w-full max-w-xs">
                      <p className="text-xs text-muted-foreground mb-1">Merchant</p>
                      <p className="text-card-foreground font-medium">Rahul General Store</p>
                      <p className="text-xs text-muted-foreground mt-2 mb-1">UPI ID</p>
                      <p className="text-sm text-indigo-300 font-mono">rahul.gst@paytm</p>
                    </div>
                    <Button className="mt-4 w-full bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white h-12 shadow-lg shadow-emerald-500/20">
                      Proceed to Pay
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-8">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.5 }}
                      className="h-24 w-24 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center mb-4"
                    >
                      <QrCodeIcon className="h-12 w-12 text-indigo-400" />
                    </motion.div>
                    <p className="text-card-foreground text-lg font-semibold">Scan QR Code</p>
                    <p className="text-muted-foreground text-sm mt-1">Position QR code in the frame</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-3">
            <Button
              onClick={startCamera}
              disabled={isScanning}
              className="flex-1 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/20"
            >
              <Camera className="h-4 w-4 mr-2" />
              {isScanning ? "Scanning..." : "Scan with Camera"}
            </Button>
            <Button
              onClick={() => fileInputRef.current?.click()}
              variant="outline"
              className="h-12 border-border text-muted-foreground hover:bg-muted"
            >
              <Upload className="h-4 w-4" />
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>

          {!isScanning && !scanned && (
            <div
              onDrop={handleDrop}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              className={cn(
                "flex flex-col items-center justify-center p-8 rounded-xl border-2 border-dashed transition-all cursor-pointer",
                isDragging
                  ? "border-indigo-400 bg-indigo-500/10"
                  : "border-border bg-muted/30 hover:border-indigo-400/50 hover:bg-muted/50"
              )}
              onClick={() => fileInputRef.current?.click()}
            >
              <ImageIcon className={cn("h-8 w-8 mb-2", isDragging ? "text-indigo-400" : "text-muted-foreground")} />
              <p className={cn("text-sm font-medium", isDragging ? "text-indigo-300" : "text-muted-foreground")}>
                {isDragging ? "Drop image here" : "Upload QR code image"}
              </p>
              <p className="text-xs text-muted-foreground/70 mt-1">PNG, JPG, WebP</p>
            </div>
          )}

          {scanned && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Button
                onClick={resetScanner}
                variant="outline"
                className="w-full border-border text-muted-foreground hover:bg-muted h-11"
              >
                <X className="h-4 w-4 mr-2" />
                Scan Another
              </Button>
            </motion.div>
          )}
        </motion.div>

        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card className="glow-card border-border bg-card">
              <CardHeader>
                <CardTitle className="text-card-foreground text-sm flex items-center gap-2">
                  <Smartphone className="h-4 w-4 text-indigo-400" />
                  Supported Apps
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {supportedApps.map((app) => (
                    <div
                      key={app.name}
                      className="hover-card flex items-center gap-3 p-3 rounded-xl bg-muted/50 border border-border"
                    >
                      <div className={cn("h-10 w-10 rounded-lg bg-gradient-to-br flex items-center justify-center shadow-lg", app.color)}>
                        <span className="text-xs font-bold text-white">{app.name.slice(0, 2).toUpperCase()}</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-card-foreground">{app.name}</p>
                        <p className="text-[10px] text-muted-foreground">UPI Payment</p>
                      </div>
                    </div>
                  ))}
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
                <CardTitle className="text-card-foreground text-sm flex items-center gap-2">
                  <Shield className="h-4 w-4 text-emerald-400" />
                  Secure Payments
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-3">
                {[
                  "End-to-end encrypted QR scanning",
                  "Supports all UPI QR formats",
                  "No data stored on device",
                  "Instant payment processing",
                ].map((text, i) => (
                  <div key={i} className="flex items-start gap-3 p-2 rounded-lg bg-muted/30">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                    <span>{text}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <Card className="glow-card border-border bg-card">
              <CardHeader>
                <CardTitle className="text-card-foreground text-sm">Recent Scans</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {[
                  { merchant: "Om Sweets", amount: 250, time: "2 min ago" },
                  { merchant: "Metro Station", amount: 60, time: "1 hr ago" },
                  { merchant: "Big Bazaar", amount: 1245, time: "3 hrs ago" },
                ].map((scan, i) => (
                  <div key={i} className="hover-card flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border">
                    <div>
                      <p className="text-sm text-card-foreground">{scan.merchant}</p>
                      <p className="text-xs text-muted-foreground">{scan.time}</p>
                    </div>
                    <p className="text-sm font-medium text-card-foreground">₹{scan.amount}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
