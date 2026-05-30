export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'retailer' | 'superadmin';
  avatar?: string;
  kycStatus: 'verified' | 'pending' | 'rejected';
}

export interface Wallet {
  cashBalance: number;
  mainBalance: number;
  commissionBalance: number;
  totalDeposited: number;
  totalWithdrawn: number;
}

export interface Transaction {
  id: string;
  txnId: string;
  user: string;
  provider: string;
  service: string;
  amount: number;
  charges: number;
  status: 'success' | 'failed' | 'pending' | 'refunded';
  date: string;
  type: 'credit' | 'debit';
}

export interface PaymentGateway {
  id: string;
  name: string;
  fee: number;
  settlement: string;
  minAmount: number;
  maxAmount: number;
}

export interface Provider {
  id: string;
  name: string;
  logo: string;
  category: string;
  states: string[];
  popular: boolean;
}

export interface BillCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Bill {
  id: string;
  consumerName: string;
  consumerNumber: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'unpaid' | 'pending';
  category: string;
  provider: string;
}

export interface Complaint {
  id: string;
  ticketId: string;
  subject: string;
  description: string;
  status: 'open' | 'resolved' | 'pending';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  date: string;
  category: string;
}

export interface Settlement {
  id: string;
  date: string;
  amount: number;
  commission: number;
  status: 'settled' | 'processed' | 'pending' | 'failed';
  type: 'credit' | 'debit';
  provider: string;
  txnCount: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  date: string;
}

export interface TrendPoint {
  date: string;
  value: number;
}

export interface Analytics {
  totalTransactions: number;
  successTransactions: number;
  failedTransactions: number;
  walletBalance: number;
  revenue: number;
  todayVolume: number;
  pendingRequests: number;
  complaints: number;
  monthlyData: MonthlyData[];
  providerUsage: ProviderUsage[];
  volumeTrend: TrendPoint[];
  revenueTrend: TrendPoint[];
}

export interface MonthlyData {
  month: string;
  volume: number;
  revenue: number;
  success: number;
  failed: number;
}

export interface ProviderUsage {
  name: string;
  value: number;
  color: string;
}

export interface AEPSDevice {
  id: string;
  name: string;
  status: 'connected' | 'disconnected' | 'error';
  lastUsed: string;
  location: string;
}

export interface KYCInfo {
  aadhaar: string;
  pan: string;
  gst: string;
  bankAccount: string;
  ifsc: string;
  status: 'verified' | 'pending' | 'incomplete';
}

export interface Session {
  id: string;
  device: string;
  browser: string;
  ip: string;
  location: string;
  lastActive: string;
  current: boolean;
}

export interface ComplianceDoc {
  id: string;
  name: string;
  type: string;
  status: 'verified' | 'pending' | 'rejected';
  uploadedAt: string;
  size: string;
}
