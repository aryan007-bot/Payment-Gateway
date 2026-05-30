import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  AlertCircle,
  XCircle,
  Upload,
  FileText,
  Building2,
  Hash,
  Smartphone,
  Trash2,
  Plus,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const validateGst = (gst: string) => /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(gst);

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat",
  "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh",
  "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh",
  "Uttarakhand", "West Bengal", "Delhi", "Puducherry",
];

export default function CompliancePage() {
  const [firmName, setFirmName] = useState("");
  const [state, setState] = useState("");
  const [gstNumber, setGstNumber] = useState("");
  const [confirmGst, setConfirmGst] = useState("");
  const [gstError, setGstError] = useState("");
  const [gstVerified, setGstVerified] = useState(false);

  const [upiIds, setUpiIds] = useState<string[]>(["merchant@paytm", "shop@upi"]);
  const [newUpi, setNewUpi] = useState("");

  const [documents, setDocuments] = useState<{ name: string; size: number; type: string }[]>([]);
  const [docError, setDocError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const handleGstVerify = () => {
    if (gstNumber !== confirmGst) {
      setGstError("GST numbers do not match");
      return;
    }
    if (!validateGst(gstNumber)) {
      setGstError("Invalid GST format (e.g. 27AABCU1234A1Z5)");
      return;
    }
    setGstError("");
    setGstVerified(true);
  };

  const handleAddUpi = () => {
    if (!newUpi.includes("@")) return;
    if (upiIds.length >= 5) return;
    setUpiIds([...upiIds, newUpi]);
    setNewUpi("");
  };

  const handleRemoveUpi = (index: number) => {
    setUpiIds(upiIds.filter((_, i) => i !== index));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setDocError("");
    if (file.size > 2 * 1024 * 1024) {
      setDocError("File size must be less than 2MB");
      return;
    }
    const ext = file.name.split(".").pop()?.toLowerCase();
    if (!["pdf", "jpg", "jpeg", "png"].includes(ext || "")) {
      setDocError("Only PDF, JPG, PNG files are allowed");
      return;
    }
    setDocuments([...documents, { name: file.name, size: file.size, type: file.type }]);
  };

  const handleRemoveDoc = (index: number) => {
    setDocuments(documents.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6 p-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-foreground">Compliance</h1>
        <p className="text-muted-foreground mt-1">Manage your compliance documents and verifications</p>
      </motion.div>

      <Tabs defaultValue="gst" className="space-y-4">
        <TabsList className="bg-muted border border-border">
          <TabsTrigger value="gst" className="text-muted-foreground data-[state=active]:text-card-foreground data-[state=active]:bg-card">
            <Building2 className="h-4 w-4 mr-2" />
            GST Verification
          </TabsTrigger>
          <TabsTrigger value="upi" className="text-muted-foreground data-[state=active]:text-card-foreground data-[state=active]:bg-card">
            <Smartphone className="h-4 w-4 mr-2" />
            UPI Whitelist
          </TabsTrigger>
          <TabsTrigger value="documents" className="text-muted-foreground data-[state=active]:text-card-foreground data-[state=active]:bg-card">
            <FileText className="h-4 w-4 mr-2" />
            Documents
          </TabsTrigger>
        </TabsList>

        <TabsContent value="gst">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="glow-card border-border bg-card max-w-2xl">
              <CardHeader>
                <CardTitle className="text-card-foreground">GST Verification</CardTitle>
                <CardDescription>Verify your GST details for compliance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {gstVerified ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center"
                  >
                    <div className="h-16 w-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-card-foreground mb-1">GST Verified</h3>
                    <p className="text-sm text-muted-foreground mb-4">Your GST details have been verified successfully</p>
                    <div className="p-3 rounded-lg bg-muted border border-border mb-4 text-left text-sm space-y-1">
                      <p><span className="text-muted-foreground">Firm: </span><span className="text-card-foreground font-medium">{firmName}</span></p>
                      <p><span className="text-muted-foreground">State: </span><span className="text-card-foreground font-medium">{state}</span></p>
                      <p><span className="text-muted-foreground">GST: </span><span className="text-card-foreground font-medium font-mono">{gstNumber}</span></p>
                    </div>
                    <Button
                      onClick={() => { setGstVerified(false); setGstNumber(""); setConfirmGst(""); }}
                      variant="outline"
                      className="border-border text-muted-foreground"
                    >
                      Update Details
                    </Button>
                  </motion.div>
                ) : (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs text-muted-foreground flex items-center gap-1">
                          <Building2 className="h-3 w-3" />
                          Firm / Business Name
                        </label>
                        <Input
                          value={firmName}
                          onChange={(e) => setFirmName(e.target.value)}
                          placeholder="Enter firm name"
                          className="h-11 bg-muted border-border text-card-foreground placeholder:text-muted-foreground"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs text-muted-foreground flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          State
                        </label>
                        <select
                          value={state}
                          onChange={(e) => setState(e.target.value)}
                          className="w-full h-11 px-3 bg-muted border border-border text-card-foreground text-sm rounded-lg"
                        >
                          <option value="">Select state</option>
                          {INDIAN_STATES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-muted-foreground flex items-center gap-1">
                        <Hash className="h-3 w-3" />
                        GST Number
                      </label>
                      <div className="relative">
                        <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          value={gstNumber}
                          onChange={(e) => { setGstNumber(e.target.value.toUpperCase()); setGstError(""); }}
                          placeholder="27AABCU1234A1Z5"
                          maxLength={15}
                          className="pl-10 h-11 bg-muted border-border text-card-foreground placeholder:text-muted-foreground font-mono"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-muted-foreground flex items-center gap-1">
                        <Hash className="h-3 w-3" />
                        Confirm GST Number
                      </label>
                      <div className="relative">
                        <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          value={confirmGst}
                          onChange={(e) => { setConfirmGst(e.target.value.toUpperCase()); setGstError(""); }}
                          placeholder="Re-enter GST number"
                          maxLength={15}
                          className="pl-10 h-11 bg-muted border-border text-card-foreground placeholder:text-muted-foreground font-mono"
                        />
                      </div>
                    </div>
                    {gstError && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-sm text-destructive flex items-center gap-1 bg-destructive/10 p-2 rounded-lg"
                      >
                        <AlertCircle className="h-3.5 w-3.5" />
                        {gstError}
                      </motion.p>
                    )}
                    <Button
                      onClick={handleGstVerify}
                      disabled={!firmName || !state || !gstNumber || !confirmGst}
                      className="w-full h-11 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/20"
                    >
                      Verify GST
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="upi">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="glow-card border-border bg-card max-w-2xl">
              <CardHeader>
                <CardTitle className="text-card-foreground">UPI ID Whitelist</CardTitle>
                <CardDescription>Add up to 5 UPI IDs for settlement ({upiIds.length}/5)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      value={newUpi}
                      onChange={(e) => setNewUpi(e.target.value)}
                      placeholder="Enter UPI ID (e.g. merchant@paytm)"
                      className="pl-9 h-11 bg-muted border-border text-card-foreground placeholder:text-muted-foreground"
                    />
                  </div>
                  <Button
                    onClick={handleAddUpi}
                    disabled={!newUpi.includes("@") || upiIds.length >= 5}
                    className="h-11 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>

                <div className="space-y-2">
                  <AnimatePresence>
                    {upiIds.map((upi, i) => (
                      <motion.div
                        key={upi}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="hover-card flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border"
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                            <Smartphone className="h-4 w-4 text-indigo-400" />
                          </div>
                          <span className="text-sm text-card-foreground font-mono">{upi}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-[10px] text-amber-400 border-amber-500/30 bg-amber-500/10">
                            Pending Verification
                          </Badge>
                          <button
                            onClick={() => handleRemoveUpi(i)}
                            className="text-muted-foreground hover:text-destructive transition-colors p-1"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {upiIds.length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-4">No UPI IDs added yet</p>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="documents">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="glow-card border-border bg-card max-w-2xl">
              <CardHeader>
                <CardTitle className="text-card-foreground">Document Upload</CardTitle>
                <CardDescription>Upload compliance documents (Max 2MB, PDF/JPG/PNG)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div
                  onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e: React.DragEvent<HTMLDivElement>) => { e.preventDefault(); setIsDragging(false); const file = e.dataTransfer.files?.[0]; if (!file) return; setDocError(""); if (file.size > 2 * 1024 * 1024) { setDocError("File size must be less than 2MB"); return; } const ext = file.name.split(".").pop()?.toLowerCase(); if (!["pdf", "jpg", "jpeg", "png"].includes(ext || "")) { setDocError("Only PDF, JPG, PNG files are allowed"); return; } setDocuments([...documents, { name: file.name, size: file.size, type: file.type }]); }}
                  className={cn(
                    "flex flex-col items-center justify-center p-8 rounded-xl border-2 border-dashed transition-all cursor-pointer",
                    isDragging
                      ? "border-indigo-400 bg-indigo-500/10"
                      : "border-border hover:border-indigo-400/50 bg-muted/30"
                  )}
                  onClick={() => document.getElementById("file-upload")?.click()}
                >
                  <Upload className={cn("h-8 w-8 mb-2", isDragging ? "text-indigo-400" : "text-muted-foreground")} />
                  <p className={cn("text-sm font-medium", isDragging ? "text-indigo-300" : "text-muted-foreground")}>
                    {isDragging ? "Drop files here" : "Click or drag to upload"}
                  </p>
                  <p className="text-xs text-muted-foreground/70 mt-1">PDF, JPG, PNG up to 2MB</p>
                  <input id="file-upload" type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileUpload} className="hidden" />
                </div>

                {docError && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-destructive flex items-center gap-1 bg-destructive/10 p-2 rounded-lg"
                  >
                    <AlertCircle className="h-3.5 w-3.5" />
                    {docError}
                  </motion.p>
                )}

                <AnimatePresence>
                  {documents.map((doc, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="hover-card flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                          <FileText className="h-4 w-4 text-indigo-400" />
                        </div>
                        <div>
                          <p className="text-sm text-card-foreground">{doc.name}</p>
                          <p className="text-xs text-muted-foreground">{(doc.size / 1024).toFixed(1)} KB</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveDoc(i)}
                        className="text-muted-foreground hover:text-destructive transition-colors p-1"
                      >
                        <XCircle className="h-4 w-4" />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {documents.length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-2">No documents uploaded</p>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
