import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Plus,
  Tag,
  CalendarDays,
  User,
  Flame,
  Archive,
  ArrowDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface Complaint {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: "low" | "medium" | "high";
  status: "pending" | "resolved";
  date: string;
  resolvedDate?: string;
}

const initialComplaints: Complaint[] = [
  { id: "CMP-001", title: "Transaction failed - amount debited", description: "Amount of ₹2,500 debited but transaction failed", category: "Transaction", priority: "high", status: "pending", date: "28 May 2026" },
  { id: "CMP-002", title: "Wrong amount credited", description: "Received ₹500 instead of ₹1,000", category: "Settlement", priority: "medium", status: "pending", date: "27 May 2026" },
  { id: "CMP-003", title: "Service not working", description: "AEPS service showing error", category: "Technical", priority: "high", status: "pending", date: "26 May 2026" },
  { id: "CMP-004", title: "Refund not processed", description: "Refund of ₹1,200 not credited", category: "Refund", priority: "medium", status: "resolved", date: "25 May 2026", resolvedDate: "27 May 2026" },
  { id: "CMP-005", title: "KYC update pending", description: "KYC submitted but not updated", category: "KYC", priority: "low", status: "resolved", date: "20 May 2026", resolvedDate: "22 May 2026" },
];

const complaintCategories = ["Transaction", "Settlement", "Technical", "Refund", "KYC", "Other"];

type ComplaintForm = {
  title: string;
  description: string;
  category: string;
  priority: "low" | "medium" | "high";
};

export default function ComplaintsPage() {
  const [complaints, setComplaints] = useState(initialComplaints);
  const [activeTab, setActiveTab] = useState("pending");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newComplaint, setNewComplaint] = useState<ComplaintForm>({ title: "", description: "", category: "Transaction", priority: "medium" });

  const filtered = complaints.filter((c) => activeTab === "all" || c.status === activeTab);

  const handleSubmit = () => {
    const complaint: Complaint = {
      id: `CMP-${String(complaints.length + 1).padStart(3, "0")}`,
      ...newComplaint,
      status: "pending",
      date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    };
    setComplaints([complaint, ...complaints]);
    setDialogOpen(false);
    setNewComplaint({ title: "", description: "", category: "Transaction", priority: "medium" });
  };

  const priorityConfig: Record<string, { color: string; label: string; icon: any }> = {
    high: { color: "text-red-400 bg-red-500/10 border-red-500/30", label: "High", icon: Flame },
    medium: { color: "text-amber-400 bg-amber-500/10 border-amber-500/30", label: "Medium", icon: AlertTriangle },
    low: { color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30", label: "Low", icon: ArrowDown },
  };

  return (
    <div className="space-y-6 p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between flex-wrap gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-foreground">Complaints</h1>
          <p className="text-muted-foreground mt-1">Manage and track your complaints</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/20">
              <Plus className="h-4 w-4 mr-2" />
              Raise Complaint
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border text-card-foreground max-w-md">
            <DialogHeader>
              <DialogTitle>Raise a Complaint</DialogTitle>
              <DialogDescription className="text-muted-foreground">
                Describe your issue and we'll get back to you
              </DialogDescription>
            </DialogHeader>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Category</label>
                <div className="relative">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <select
                    value={newComplaint.category}
                    onChange={(e) => setNewComplaint({ ...newComplaint, category: e.target.value })}
                    className="w-full h-10 pl-9 bg-muted border border-border text-card-foreground text-sm rounded-lg appearance-none"
                  >
                    {complaintCategories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Priority</label>
                <div className="flex gap-2">
                  {(["low", "medium", "high"] as const).map((p) => {
                    const cfg = priorityConfig[p];
                    const PIcon = cfg.icon;
                    return (
                      <button
                        key={p}
                        onClick={() => setNewComplaint({ ...newComplaint, priority: p })}
                        className={cn(
                          "flex-1 p-2.5 rounded-lg text-xs font-medium border transition-all capitalize flex items-center justify-center gap-1.5",
                          newComplaint.priority === p
                            ? cfg.color
                            : "border-border text-muted-foreground bg-muted"
                        )}
                      >
                        <PIcon className="h-3.5 w-3.5" />
                        {p}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Title</label>
                <Input
                  value={newComplaint.title}
                  onChange={(e) => setNewComplaint({ ...newComplaint, title: e.target.value })}
                  placeholder="Brief title of your issue"
                  className="h-10 bg-muted border-border text-card-foreground placeholder:text-muted-foreground"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Description</label>
                <textarea
                  value={newComplaint.description}
                  onChange={(e) => setNewComplaint({ ...newComplaint, description: e.target.value })}
                  placeholder="Describe your issue in detail"
                  rows={4}
                  className="w-full p-3 bg-muted border border-border text-card-foreground text-sm rounded-lg resize-none placeholder:text-muted-foreground"
                />
              </div>
              <Button
                onClick={handleSubmit}
                disabled={!newComplaint.title || !newComplaint.description}
                className="w-full h-11 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/20"
              >
                Submit Complaint
              </Button>
            </motion.div>
          </DialogContent>
        </Dialog>
      </motion.div>

      <Tabs defaultValue="pending" onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="bg-muted border border-border">
          <TabsTrigger value="pending" className="text-muted-foreground data-[state=active]:text-card-foreground data-[state=active]:bg-card">
            <Clock className="h-4 w-4 mr-2" />
            Pending ({complaints.filter((c) => c.status === "pending").length})
          </TabsTrigger>
          <TabsTrigger value="resolved" className="text-muted-foreground data-[state=active]:text-card-foreground data-[state=active]:bg-card">
            <CheckCircle2 className="h-4 w-4 mr-2" />
            Resolved ({complaints.filter((c) => c.status === "resolved").length})
          </TabsTrigger>
          <TabsTrigger value="all" className="text-muted-foreground data-[state=active]:text-card-foreground data-[state=active]:bg-card">
            All ({complaints.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab}>
          <div className="space-y-3">
            <AnimatePresence>
              {filtered.map((complaint, i) => {
                const PCfg = priorityConfig[complaint.priority];
                const PIcon = PCfg.icon;
                return (
                  <motion.div
                    key={complaint.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ delay: i * 0.03 }}
                  >
                    <Card className="glow-card border-border bg-card hover-card">
                      <CardContent className="p-5">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4 flex-1">
                            <div className={cn(
                              "h-10 w-10 rounded-lg flex items-center justify-center shrink-0",
                              complaint.status === "resolved" ? "bg-emerald-500/20" : "bg-amber-500/20"
                            )}>
                              {complaint.status === "resolved" ? (
                                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                              ) : (
                                <AlertTriangle className="h-5 w-5 text-amber-400" />
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <h3 className="text-card-foreground font-medium">{complaint.title}</h3>
                                <Badge variant="outline" className={cn("text-[10px] capitalize flex items-center gap-1", PCfg.color)}>
                                  <PIcon className="h-3 w-3" />
                                  {complaint.priority}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground mb-2">{complaint.description}</p>
                              <div className="flex items-center gap-4 text-xs text-muted-foreground flex-wrap">
                                <span className="flex items-center gap-1 bg-muted/50 px-2 py-0.5 rounded">
                                  <Tag className="h-3 w-3" />
                                  {complaint.category}
                                </span>
                                <span className="flex items-center gap-1">
                                  <CalendarDays className="h-3 w-3" />
                                  {complaint.date}
                                </span>
                                {complaint.resolvedDate && (
                                  <span className="flex items-center gap-1 text-emerald-400">
                                    <CheckCircle2 className="h-3 w-3" />
                                    Resolved: {complaint.resolvedDate}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          <Badge
                            variant="outline"
                            className={cn(
                              "text-xs shrink-0",
                              complaint.status === "resolved"
                                ? "text-emerald-500 border-emerald-500/30 bg-emerald-500/10"
                                : "text-amber-500 border-amber-500/30 bg-amber-500/10"
                            )}
                          >
                            {complaint.status}
                          </Badge>
                        </div>

                        {complaint.status === "pending" && (
                          <div className="mt-4 pt-4 border-t border-border">
                            <div className="flex items-center gap-3">
                              <div className="flex -space-x-2">
                                {[1, 2, 3].map((n) => (
                                  <div key={n} className="h-7 w-7 rounded-full bg-muted border-2 border-card flex items-center justify-center">
                                    <User className="h-3 w-3 text-muted-foreground" />
                                  </div>
                                ))}
                              </div>
                              <p className="text-xs text-muted-foreground">Assigned to support team</p>
                              <span className="text-xs text-muted-foreground ml-auto">Expected: 48 hrs</span>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
              {filtered.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">No complaints found</div>
              )}
            </AnimatePresence>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
