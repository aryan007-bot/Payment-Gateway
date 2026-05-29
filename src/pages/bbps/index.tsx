import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap,
  Droplets,
  Tv,
  Smartphone,
  Wifi,
  CreditCard,
  Building2,
  GraduationCap,
  Shield,
  Car,
  Heart,
  Home,
  Newspaper,
  Gamepad2,
  MoreHorizontal,
  Search,
  X,
  AlertCircle,
  CheckCircle2,
  FileText,
  Banknote,
  CalendarDays,
  User,
  ArrowRight,
  RefreshCw,
  Clock,
  Sparkles,
  Filter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const categoryIcons: Record<string, React.ElementType> = {
  Electricity: Zap,
  Water: Droplets,
  "DTH / Cable TV": Tv,
  Mobile: Smartphone,
  Broadband: Wifi,
  "Credit Card": CreditCard,
  Insurance: Shield,
  "Municipal Taxes": Building2,
  "Education Fees": GraduationCap,
  Fastag: Car,
  Loans: Banknote,
  Gas: Home,
  "Landline / Telephone": Smartphone,
  "Hospital / Health": Heart,
  "Newspaper / Magazine": Newspaper,
  "Entertainment / Gaming": Gamepad2,
};

const categoryGradients: Record<string, string> = {
  Electricity: "from-amber-500/20 to-yellow-500/10",
  Water: "from-blue-500/20 to-cyan-500/10",
  "DTH / Cable TV": "from-cyan-500/20 to-teal-500/10",
  Mobile: "from-green-500/20 to-emerald-500/10",
  Broadband: "from-purple-500/20 to-violet-500/10",
  "Credit Card": "from-orange-500/20 to-red-500/10",
  Insurance: "from-indigo-500/20 to-blue-500/10",
  "Municipal Taxes": "from-slate-500/20 to-gray-500/10",
  "Education Fees": "from-pink-500/20 to-rose-500/10",
  Fastag: "from-teal-500/20 to-cyan-500/10",
  Loans: "from-rose-500/20 to-pink-500/10",
  Gas: "from-red-500/20 to-orange-500/10",
  "Landline / Telephone": "from-sky-500/20 to-blue-500/10",
  "Hospital / Health": "from-red-500/20 to-rose-500/10",
  "Newspaper / Magazine": "from-stone-500/20 to-slate-500/10",
  "Entertainment / Gaming": "from-fuchsia-500/20 to-purple-500/10",
};

const categoryColors: Record<string, string> = {
  Electricity: "text-amber-400",
  Water: "text-blue-400",
  "DTH / Cable TV": "text-cyan-400",
  Mobile: "text-green-400",
  Broadband: "text-purple-400",
  "Credit Card": "text-orange-400",
  Insurance: "text-indigo-400",
  "Municipal Taxes": "text-slate-400",
  "Education Fees": "text-pink-400",
  Fastag: "text-teal-400",
  Loans: "text-rose-400",
  Gas: "text-red-400",
  "Landline / Telephone": "text-sky-400",
  "Hospital / Health": "text-red-400",
  "Newspaper / Magazine": "text-stone-400",
  "Entertainment / Gaming": "text-fuchsia-400",
};

function FloatingInput({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  const [focused, setFocused] = useState(false);
  const floating = focused || value.length > 0;

  return (
    <div className="relative">
      <motion.div
        animate={{
          borderColor: focused ? "rgb(99,102,241)" : "rgb(51,65,85)",
          boxShadow: focused ? "0 0 0 1px rgba(99,102,241,0.3)" : "0 0 0 0px transparent",
        }}
        className="rounded-xl border bg-slate-800/60"
      >
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={floating ? "" : placeholder}
          className="w-full px-4 h-12 bg-transparent border-0 text-white placeholder:text-slate-500 focus:outline-none focus:ring-0 pt-4"
        />
        <motion.label
          animate={{
            y: floating ? -10 : 0,
            scale: floating ? 0.75 : 1,
            color: focused ? "rgb(99,102,241)" : "rgb(100,116,139)",
          }}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none origin-left"
        >
          {label}
        </motion.label>
        {floating && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            {value.length > 0 ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            ) : null}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50">
      <Card className="border border-slate-800/50 bg-slate-900 backdrop-blur-xl overflow-hidden">
        <CardContent className="p-8 text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="mx-auto h-16 w-16 border-4 border-indigo-500/30 border-t-indigo-400 rounded-full mb-6"
          />
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="space-y-3"
          >
            <Skeleton className="h-5 w-48 mx-auto bg-slate-800" />
            <Skeleton className="h-4 w-32 mx-auto bg-slate-800" />
          </motion.div>
          <div className="mt-6 space-y-3">
            <Skeleton className="h-12 w-full rounded-xl bg-slate-800" />
            <Skeleton className="h-12 w-full rounded-xl bg-slate-800" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function RetryAnimation() {
  return (
    <motion.div
      animate={{
        rotate: [0, 15, -15, 15, 0],
      }}
      transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 2 }}
      className="mx-auto h-20 w-20 rounded-full bg-gradient-to-br from-red-500/20 to-rose-500/20 flex items-center justify-center"
    >
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <AlertCircle className="h-10 w-10 text-red-400" />
      </motion.div>
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-20 w-20 rounded-full border border-red-500/20"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.3,
          }}
        />
      ))}
    </motion.div>
  );
}

export default function BbpsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showProviders, setShowProviders] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const [providerSearch, setProviderSearch] = useState("");
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [flow, setFlow] = useState<"select" | "fetching" | "result" | "error">("select");
  const [showCategoryDialog, setShowCategoryDialog] = useState(false);

  const categories = [
    { id: "electricity", name: "Electricity", icon: "Zap", providers: 12 },
    { id: "water", name: "Water", icon: "Droplets", providers: 8 },
    { id: "dth", name: "DTH / Cable TV", icon: "Tv", providers: 6 },
    { id: "mobile", name: "Mobile", icon: "Smartphone", providers: 4 },
    { id: "broadband", name: "Broadband", icon: "Wifi", providers: 5 },
    { id: "creditcard", name: "Credit Card", icon: "CreditCard", providers: 10 },
    { id: "insurance", name: "Insurance", icon: "Shield", providers: 7 },
    { id: "municipal", name: "Municipal Taxes", icon: "Building2", providers: 3 },
    { id: "education", name: "Education Fees", icon: "GraduationCap", providers: 9 },
    { id: "fastag", name: "Fastag", icon: "Car", providers: 4 },
    { id: "loans", name: "Loans", icon: "Banknote", providers: 6 },
    { id: "gas", name: "Gas", icon: "Home", providers: 5 },
    { id: "landline", name: "Landline", icon: "Smartphone", providers: 3 },
    { id: "health", name: "Hospital / Health", icon: "Heart", providers: 4 },
    { id: "newspaper", name: "Newspaper", icon: "Newspaper", providers: 2 },
    { id: "entertainment", name: "Entertainment", icon: "Gamepad2", providers: 3 },
  ];

  const providers = [
    { id: "bsnl", name: "BSNL", category: "mobile", popular: true },
    { id: "airtel", name: "Airtel", category: "mobile", popular: true },
    { id: "jio", name: "Jio", category: "mobile", popular: true },
    { id: "vi", name: "VI", category: "mobile", popular: true },
    { id: "jvodn", name: "Jodhpur Vidyut Vitran Nigam Ltd", category: "electricity", popular: true },
    { id: "bses", name: "BSES Rajdhani Power Ltd", category: "electricity", popular: false },
    { id: "iocl", name: "IOCL Indane", category: "gas", popular: true },
    { id: "mgl", name: "Mahanagar Gas Ltd", category: "gas", popular: false },
    { id: "tatasky", name: "Tata Sky", category: "dth", popular: true },
    { id: "dishtv", name: "Dish TV", category: "dth", popular: false },
    { id: "airtelbb", name: "Airtel Broadband", category: "broadband", popular: true },
    { id: "jiofiber", name: "Jio Fiber", category: "broadband", popular: true },
    { id: "lic", name: "LIC of India", category: "insurance", popular: true },
    { id: "bajaj", name: "Bajaj Allianz Insurance", category: "insurance", popular: false },
    { id: "sbi", name: "SBI Loans", category: "loans", popular: true },
    { id: "hdfcpl", name: "HDFC Personal Loan", category: "loans", popular: false },
    { id: "icici", name: "ICICI Bank Credit Card", category: "creditcard", popular: true },
    { id: "axis", name: "Axis Bank Credit Card", category: "creditcard", popular: false },
    { id: "jmc", name: "Jaipur Municipal Corporation", category: "water", popular: true },
  ];

  const filteredProviders = providers.filter(
    (p) =>
      (!selectedCategory || p.category === selectedCategory) &&
      p.name.toLowerCase().includes(providerSearch.toLowerCase())
  );

  const getFieldForCategory = (catId: string | null) => {
    const fields: Record<string, { label: string; placeholder: string; key: string }[]> = {
      electricity: [
        { label: "Consumer Number", placeholder: "Enter 12-digit consumer number", key: "consumerNo" },
        { label: "Zone Code", placeholder: "Enter zone code (optional)", key: "zoneCode" },
      ],
      water: [
        { label: "RR Number", placeholder: "Enter RR number", key: "rrNumber" },
        { label: "Connection ID", placeholder: "Enter connection ID", key: "connectionId" },
      ],
      dth: [
        { label: "Subscriber ID", placeholder: "Enter subscriber ID", key: "subscriberId" },
      ],
      mobile: [
        { label: "Mobile Number", placeholder: "Enter 10-digit mobile number", key: "mobileNumber" },
        { label: "Operator", placeholder: "Select operator", key: "operator" },
      ],
      broadband: [
        { label: "Customer ID", placeholder: "Enter customer ID", key: "customerId" },
      ],
      creditcard: [
        { label: "Card Number", placeholder: "Enter last 4 digits of card", key: "cardNumber" },
      ],
      insurance: [
        { label: "Policy Number", placeholder: "Enter policy number", key: "policyNumber" },
        { label: "DOB (DD-MM-YYYY)", placeholder: "Enter date of birth", key: "dob" },
      ],
      municipal: [
        { label: "Property ID", placeholder: "Enter property ID", key: "propertyId" },
      ],
      education: [
        { label: "Student ID", placeholder: "Enter student ID / roll number", key: "studentId" },
        { label: "Institute Code", placeholder: "Enter institute code", key: "instituteCode" },
      ],
      fastag: [
        { label: "Vehicle Number", placeholder: "Enter vehicle number (e.g. UP32AB1234)", key: "vehicleNo" },
      ],
      loans: [
        { label: "Loan Account Number", placeholder: "Enter loan account number", key: "loanAccount" },
      ],
      gas: [
        { label: "Consumer Number", placeholder: "Enter 17-digit consumer number", key: "consumerNo" },
      ],
      landline: [
        { label: "Phone Number", placeholder: "Enter landline number with STD code", key: "phoneNo" },
      ],
      health: [
        { label: "Patient ID", placeholder: "Enter patient ID / UHID", key: "patientId" },
      ],
      newspaper: [
        { label: "Customer ID", placeholder: "Enter customer ID", key: "customerId" },
      ],
      entertainment: [
        { label: "Username / ID", placeholder: "Enter username or ID", key: "username" },
      ],
    };
    return fields[catId || ""] || [{ label: "Account Number", placeholder: "Enter account number", key: "accountNo" }];
  };

  const handleCategorySelect = (catId: string) => {
    setSelectedCategory(catId);
    setSelectedProvider(null);
    setShowProviders(true);
    setFormData({});
    setFlow("select");
    setShowCategoryDialog(false);
  };

  const handleFetchBill = async () => {
    setFlow("fetching");
    await new Promise((r) => setTimeout(r, 2500));
    if (Math.random() > 0.3) {
      setFlow("result");
    } else {
      setFlow("error");
    }
  };

  const billDetails = {
    consumerName: "Rahul Sharma",
    address: "42, Gandhi Nagar, New Delhi - 110001",
    dueAmount: 2847.5,
    dueDate: "15 Jun 2026",
    billNumber: "BILL-2026-05-001234",
    lateFee: 0,
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.04 },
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
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            Bill Payments
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
            >
              <Sparkles className="h-5 w-5 text-indigo-400" />
            </motion.div>
          </h1>
          <p className="text-slate-400 mt-1">Pay all your bills in one place</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="relative overflow-hidden border border-slate-800/50 bg-slate-900/80 backdrop-blur-xl">
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl" />
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-white">Select Category</CardTitle>
                    <CardDescription>Choose a bill category to get started</CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowCategoryDialog(true)}
                    className="border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800"
                  >
                    <Filter className="h-4 w-4 mr-1" />
                    All Categories
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-4 gap-3"
                >
                  {categories.slice(0, 8).map((cat) => {
                    const Icon = categoryIcons[cat.name] || MoreHorizontal;
                    const grad = categoryGradients[cat.name] || "from-slate-500/20 to-gray-500/10";
                    const color = categoryColors[cat.name] || "text-slate-400";
                    return (
                      <motion.button
                        key={cat.id}
                        variants={itemVariants}
                        whileHover={{
                          scale: 1.05,
                          y: -4,
                          transition: { type: "spring", stiffness: 300 },
                        }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleCategorySelect(cat.id)}
                        className={cn(
                          "flex flex-col items-center gap-2 p-4 rounded-xl border transition-all group perspective-[800px]",
                          selectedCategory === cat.id && showProviders
                            ? "border-indigo-500 bg-indigo-500/15 shadow-lg shadow-indigo-500/10"
                            : "border-slate-700/50 bg-slate-800/40 hover:border-slate-600 hover:bg-slate-800/60 hover:shadow-lg"
                        )}
                      >
                        <motion.div
                          whileHover={{ rotateY: 180 }}
                          transition={{ duration: 0.5 }}
                          className={cn(
                            "h-12 w-12 rounded-xl flex items-center justify-center transition-all bg-gradient-to-br",
                            selectedCategory === cat.id && showProviders
                              ? `${grad} ring-2 ring-indigo-500/30`
                              : "bg-slate-700/50"
                          )}
                        >
                          <Icon className={cn(
                            "h-6 w-6 transition-transform",
                            selectedCategory === cat.id && showProviders
                              ? "text-indigo-400"
                              : color
                          )} />
                        </motion.div>
                        <span className="text-xs text-slate-300 text-center font-medium leading-tight">
                          {cat.name}
                        </span>
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-[10px] px-1.5 py-0 transition-all",
                            selectedCategory === cat.id && showProviders
                              ? "text-indigo-400 border-indigo-500/30 bg-indigo-500/10"
                              : "text-slate-500 border-slate-700"
                          )}
                        >
                          {cat.providers}
                        </Badge>
                        <motion.div
                          className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                        />
                      </motion.button>
                    );
                  })}
                  {categories.length > 8 && (
                    <motion.button
                      variants={itemVariants}
                      whileHover={{ scale: 1.05, y: -4 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowCategoryDialog(true)}
                      className="flex flex-col items-center gap-2 p-4 rounded-xl border border-dashed border-slate-700/50 bg-slate-800/30 hover:border-slate-600 hover:bg-slate-800/50 transition-all"
                    >
                      <div className="h-12 w-12 rounded-xl bg-slate-700/50 flex items-center justify-center">
                        <MoreHorizontal className="h-6 w-6 text-slate-400" />
                      </div>
                      <span className="text-xs text-slate-400 text-center font-medium">
                        More
                      </span>
                      <Badge variant="outline" className="text-[10px] text-slate-500 border-slate-700 px-1.5 py-0">
                        +{categories.length - 8}
                      </Badge>
                    </motion.button>
                  )}
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>

          <AnimatePresence mode="wait">
            {showProviders && (
              <motion.div
                key="providers"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <Card className="border border-slate-800/50 bg-slate-900/80 backdrop-blur-xl">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white">Select Provider</CardTitle>
                      <motion.button
                        whileHover={{ rotate: 90 }}
                        onClick={() => { setShowProviders(false); setSelectedCategory(null); }}
                        className="text-slate-500 hover:text-white transition-colors h-8 w-8 rounded-lg hover:bg-slate-800 flex items-center justify-center"
                      >
                        <X className="h-4 w-4" />
                      </motion.button>
                    </div>
                    <div className="relative mt-2">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                      <Input
                        placeholder="Search provider..."
                        value={providerSearch}
                        onChange={(e) => setProviderSearch(e.target.value)}
                        className="pl-9 h-10 bg-slate-800/60 border-slate-700 text-white placeholder:text-slate-500 focus:border-indigo-500 focus:ring-indigo-500/30"
                      />
                      {providerSearch && (
                        <motion.button
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          onClick={() => setProviderSearch("")}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                        >
                          <X className="h-3.5 w-3.5" />
                        </motion.button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 max-h-72 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
                      <AnimatePresence mode="popLayout">
                        {filteredProviders.length === 0 ? (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-8"
                          >
                            <Search className="h-8 w-8 text-slate-600 mx-auto mb-2" />
                            <p className="text-slate-500 text-sm">No providers found</p>
                          </motion.div>
                        ) : (
                          filteredProviders.map((provider) => (
                            <motion.button
                              key={provider.id}
                              layout
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: 10 }}
                              whileHover={{ x: 4 }}
                              whileTap={{ scale: 0.99 }}
                              onClick={() => setSelectedProvider(provider.id)}
                              className={cn(
                                "w-full flex items-center gap-3 p-3 rounded-xl border transition-all",
                                selectedProvider === provider.id
                                  ? "border-indigo-500 bg-indigo-500/10 shadow-lg shadow-indigo-500/5"
                                  : "border-slate-700/50 bg-slate-800/40 hover:border-slate-600"
                              )}
                            >
                              <div className={cn(
                                "h-10 w-10 rounded-lg flex items-center justify-center text-xs font-bold transition-all",
                                selectedProvider === provider.id
                                  ? "bg-indigo-500/20 text-indigo-400"
                                  : "bg-slate-700/50 text-slate-400"
                              )}>
                                {provider.name.slice(0, 2).toUpperCase()}
                              </div>
                              <div className="text-left flex-1">
                                <span className="text-sm text-slate-300">{provider.name}</span>
                                {provider.popular && (
                                  <Badge className="ml-2 text-[10px] h-4 bg-amber-500/20 text-amber-400 border-amber-500/30">
                                    Popular
                                  </Badge>
                                )}
                              </div>
                              {selectedProvider === provider.id && (
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  transition={{ type: "spring" }}
                                >
                                  <CheckCircle2 className="h-5 w-5 text-indigo-400" />
                                </motion.div>
                              )}
                            </motion.button>
                          ))
                        )}
                      </AnimatePresence>
                    </div>

                    <AnimatePresence>
                      {selectedProvider && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-4 space-y-4 overflow-hidden"
                        >
                          <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            className="h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"
                          />
                          <p className="text-sm font-medium text-white flex items-center gap-2">
                            <FileText className="h-4 w-4 text-indigo-400" />
                            Enter Details
                          </p>
                          {getFieldForCategory(selectedCategory).map((field, i) => (
                            <motion.div
                              key={field.key}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: i * 0.1 }}
                            >
                              <FloatingInput
                                label={field.label}
                                value={formData[field.key] || ""}
                                onChange={(v) =>
                                  setFormData((prev) => ({ ...prev, [field.key]: v }))
                                }
                                placeholder={field.placeholder}
                              />
                            </motion.div>
                          ))}

                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                          >
                            <Button
                              onClick={handleFetchBill}
                              disabled={flow === "fetching" || Object.values(formData).some((v) => !v)}
                              className="w-full h-12 text-base font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/20 disabled:shadow-none disabled:opacity-50"
                            >
                              {flow === "fetching" ? (
                                <span className="flex items-center gap-2">
                                  <motion.span
                                    animate={{ rotate: 360 }}
                                    transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                                    className="inline-block h-4 w-4 border-2 border-white/30 border-t-white rounded-full"
                                  />
                                  Fetching Bill...
                                </span>
                              ) : (
                                <span className="flex items-center gap-2">
                                  Fetch Bill
                                  <ArrowRight className="h-4 w-4" />
                                </span>
                              )}
                            </Button>
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {flow === "fetching" && showProviders && (
              <SkeletonCard />
            )}

            {flow === "result" && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <Card className="relative overflow-hidden border border-slate-800/50 bg-slate-900/80 backdrop-blur-xl">
                  <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl" />
                  <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-green-500/10 rounded-full blur-3xl" />
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white">Bill Details</CardTitle>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring" }}
                      >
                        <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                          </motion.div>
                          Verified
                        </Badge>
                      </motion.div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4 relative">
                    <motion.div
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.1 }}
                      className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 backdrop-blur-sm"
                    >
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 10 }}
                        className="h-12 w-12 rounded-full bg-gradient-to-br from-indigo-500/30 to-purple-500/30 flex items-center justify-center"
                      >
                        <User className="h-6 w-6 text-indigo-400" />
                      </motion.div>
                      <div>
                        <p className="text-white font-semibold text-lg">{billDetails.consumerName}</p>
                        <p className="text-slate-400 text-sm flex items-center gap-1">
                          <Home className="h-3 w-3 text-slate-500" />
                          {billDetails.address}
                        </p>
                      </div>
                    </motion.div>

                    <div className="grid grid-cols-2 gap-4">
                      <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/50 backdrop-blur-sm"
                      >
                        <p className="text-xs text-slate-500 mb-1">Due Amount</p>
                        <motion.p
                          key={billDetails.dueAmount}
                          initial={{ scale: 1.3, color: "#34d399" }}
                          animate={{ scale: 1, color: "#ffffff" }}
                          className="text-2xl font-bold text-white"
                        >
                          ₹{billDetails.dueAmount.toLocaleString()}
                        </motion.p>
                      </motion.div>
                      <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.25 }}
                        className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/50 backdrop-blur-sm"
                      >
                        <p className="text-xs text-slate-500 mb-1">Due Date</p>
                        <div className="flex items-center gap-2">
                          <CalendarDays className="h-5 w-5 text-amber-400" />
                          <p className="text-lg font-semibold text-white">{billDetails.dueDate}</p>
                        </div>
                      </motion.div>
                    </div>

                    <motion.div
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="space-y-2 text-sm p-3 rounded-xl bg-slate-800/30"
                    >
                      <div className="flex justify-between py-2 border-b border-slate-800">
                        <span className="text-slate-400">Bill Number</span>
                        <span className="text-slate-300 font-mono text-xs">{billDetails.billNumber}</span>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="text-slate-400">Late Fee</span>
                        <span className={billDetails.lateFee > 0 ? "text-red-400" : "text-emerald-400"}>
                          ₹{billDetails.lateFee}
                        </span>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.35 }}
                      className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-400">Total Payable</span>
                        <motion.span
                          key={billDetails.dueAmount}
                          initial={{ scale: 1.5 }}
                          animate={{ scale: 1 }}
                          className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-400"
                        >
                          ₹{(billDetails.dueAmount + billDetails.lateFee).toLocaleString()}
                        </motion.span>
                      </div>
                    </motion.div>

                    <Button
                      className="w-full h-12 text-base font-semibold bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white shadow-lg shadow-emerald-500/20"
                    >
                      Pay ₹{(billDetails.dueAmount + billDetails.lateFee).toLocaleString()}
                    </Button>

                    <motion.button
                      whileHover={{ x: -2 }}
                      onClick={() => { setFlow("select"); setSelectedProvider(null); setFormData({}); }}
                      className="w-full text-center text-sm text-slate-500 hover:text-slate-300 transition-colors"
                    >
                      ← Pay another bill
                    </motion.button>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {flow === "error" && (
              <motion.div
                key="error"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <Card className="border border-slate-800/50 bg-slate-900/80 backdrop-blur-xl">
                  <CardContent className="p-8 text-center space-y-4">
                    <RetryAnimation />

                    <motion.div
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      <h3 className="text-lg font-semibold text-white">
                        Unable to get bill details from Biller
                      </h3>
                      <p className="text-sm text-slate-400 mt-1">
                        The biller service is currently unavailable. Please try again later.
                      </p>
                    </motion.div>

                    <motion.div
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="flex gap-3 justify-center"
                    >
                      <Button
                        onClick={() => { setFlow("select"); setSelectedProvider(null); }}
                        variant="outline"
                        className="border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-white"
                      >
                        <ArrowRight className="h-4 w-4 mr-1 rotate-180" />
                        Go Back
                      </Button>
                      <Button
                        onClick={handleFetchBill}
                        className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/20"
                      >
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Retry
                      </Button>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <Card className="border border-slate-800/50 bg-slate-900/80 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white text-sm flex items-center gap-2">
                <Clock className="h-4 w-4 text-indigo-400" />
                Recent Bills
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { name: "Electricity Bill", amount: 1245, date: "12 May 2026", status: "paid", icon: Zap },
                { name: "Water Bill", amount: 890, date: "10 May 2026", status: "paid", icon: Droplets },
                { name: "Broadband", amount: 699, date: "08 May 2026", status: "paid", icon: Wifi },
              ].map((bill, i) => {
                const Icon = bill.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center justify-between py-2 border-b border-slate-800/50 last:border-0 group"
                  >
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-lg bg-slate-800/60 border border-slate-700/50 flex items-center justify-center group-hover:border-indigo-500/30 transition-colors">
                        <Icon className="h-4 w-4 text-slate-400 group-hover:text-indigo-400 transition-colors" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-300 group-hover:text-white transition-colors">{bill.name}</p>
                        <p className="text-xs text-slate-500">{bill.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-white">₹{bill.amount}</p>
                      <Badge variant="outline" className="text-[10px] text-emerald-400 border-emerald-500/30 bg-emerald-500/10 px-1.5">
                        <CheckCircle2 className="h-2.5 w-2.5 mr-0.5" />
                        Paid
                      </Badge>
                    </div>
                  </motion.div>
                );
              })}
            </CardContent>
          </Card>

          <Card className="border border-slate-800/50 bg-gradient-to-br from-slate-900 to-slate-950 backdrop-blur-xl overflow-hidden">
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5"
              animate={{ opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <CardHeader className="relative">
              <CardTitle className="text-white text-sm flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-400" />
                Quick Tips
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-400 space-y-3 relative">
              {[
                "Keep your consumer number handy",
                "Bills are updated in real-time",
                "Save up to 2% with auto-pay",
                "Download receipts after payment",
              ].map((tip, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-2"
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                    className="h-1.5 w-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0"
                  />
                  <span>{tip}</span>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <Dialog open={showCategoryDialog} onOpenChange={setShowCategoryDialog}>
        <DialogContent className="bg-slate-900/95 border-slate-800 backdrop-blur-xl max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-white">All Categories</DialogTitle>
            <DialogDescription className="text-slate-400">
              Select a bill category to continue
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-4 gap-3 py-4 max-h-96 overflow-y-auto">
            {categories.map((cat) => {
              const Icon = categoryIcons[cat.name] || MoreHorizontal;
              const grad = categoryGradients[cat.name] || "from-slate-500/20 to-gray-500/10";
              const color = categoryColors[cat.name] || "text-slate-400";
              return (
                <motion.button
                  key={cat.id}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleCategorySelect(cat.id)}
                  className="flex flex-col items-center gap-2 p-3 rounded-xl border border-slate-700/50 bg-slate-800/40 hover:border-indigo-500/50 hover:bg-indigo-500/10 transition-all"
                >
                  <div className={cn("h-10 w-10 rounded-lg bg-gradient-to-br flex items-center justify-center", grad)}>
                    <Icon className={cn("h-5 w-5", color)} />
                  </div>
                  <span className="text-xs text-slate-300 text-center font-medium leading-tight">
                    {cat.name}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
