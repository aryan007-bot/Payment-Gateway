import type { Transaction, PaymentGateway, Provider, BillCategory, Complaint, Settlement, Notification, MonthlyData, ProviderUsage, AEPSDevice, Session, ComplianceDoc } from '@/types';

export const mockUser = {
  id: 'usr_1a2b3c',
  name: 'Nagesh Kumar',
  email: 'nagesh.kumar@example.com',
  phone: '+91 98765 43210',
  role: 'admin' as const,
  kycStatus: 'verified' as const,
};

export const mockWallet = {
  cashBalance: 89.19,
  mainBalance: 0.12,
  commissionBalance: 12450.00,
  totalDeposited: 2589000.00,
  totalWithdrawn: 2450000.00,
};

export const mockTransactions: Transaction[] = [
  { id: '1', txnId: 'TXN20260529001', user: 'Rahul Sharma', provider: 'RAZORPAY', service: 'Add Money', amount: 5000, charges: 175, status: 'success', date: '2026-05-29 10:23 AM', type: 'credit' },
  { id: '2', txnId: 'TXN20260529002', user: 'Priya Singh', provider: 'PAYULOG', service: 'Wallet Transfer', amount: 2500, charges: 62.5, status: 'success', date: '2026-05-29 09:45 AM', type: 'debit' },
  { id: '3', txnId: 'TXN20260529003', user: 'Amit Verma', provider: 'RAZORPAYCROWPEFAST', service: 'BBPS Payment', amount: 1250, charges: 20.87, status: 'failed', date: '2026-05-29 09:12 AM', type: 'debit' },
  { id: '4', txnId: 'TXN20260528004', user: 'Sunita Patel', provider: 'RAZORPAY', service: 'AEPS Withdrawal', amount: 3000, charges: 105, status: 'success', date: '2026-05-28 04:30 PM', type: 'debit' },
  { id: '5', txnId: 'TXN20260528005', user: 'Vikram Joshi', provider: 'PAYULOG', service: 'DTH Recharge', amount: 799, charges: 19.98, status: 'success', date: '2026-05-28 03:15 PM', type: 'debit' },
  { id: '6', txnId: 'TXN20260528006', user: 'Neha Gupta', provider: 'RAZORPAYCROWPEFAST', service: 'Electricity Bill', amount: 2340, charges: 39.08, status: 'pending', date: '2026-05-28 02:00 PM', type: 'debit' },
  { id: '7', txnId: 'TXN20260528007', user: 'Deepak Kumar', provider: 'RAZORPAY', service: 'Mobile Recharge', amount: 399, charges: 13.97, status: 'success', date: '2026-05-28 11:45 AM', type: 'debit' },
  { id: '8', txnId: 'TXN20260527008', user: 'Anjali Mehta', provider: 'PAYULOG', service: 'Fastag Recharge', amount: 500, charges: 12.5, status: 'failed', date: '2026-05-27 06:20 PM', type: 'debit' },
  { id: '9', txnId: 'TXN20260527009', user: 'Rajesh Yadav', provider: 'RAZORPAYCROWPEFAST', service: 'Insurance Premium', amount: 15000, charges: 250.5, status: 'success', date: '2026-05-27 05:00 PM', type: 'debit' },
  { id: '10', txnId: 'TXN20260527010', user: 'Pooja Rathore', provider: 'RAZORPAY', service: 'Add Money', amount: 10000, charges: 350, status: 'success', date: '2026-05-27 03:30 PM', type: 'credit' },
  { id: '11', txnId: 'TXN20260526011', user: 'Suresh Nair', provider: 'PAYULOG', service: 'Loan Repayment', amount: 25000, charges: 625, status: 'success', date: '2026-05-26 01:00 PM', type: 'debit' },
  { id: '12', txnId: 'TXN20260526012', user: 'Kavita Desai', provider: 'RAZORPAYCROWPEFAST', service: 'Credit Card Bill', amount: 45000, charges: 751.5, status: 'pending', date: '2026-05-26 10:15 AM', type: 'debit' },
  { id: '13', txnId: 'TXN20260525013', user: 'Manish Tiwari', provider: 'RAZORPAY', service: 'Education Fees', amount: 85000, charges: 2975, status: 'success', date: '2026-05-25 04:45 PM', type: 'debit' },
  { id: '14', txnId: 'TXN20260525014', user: 'Ritu Agarwal', provider: 'PAYULOG', service: 'Municipal Tax', amount: 12000, charges: 300, status: 'failed', date: '2026-05-25 02:30 PM', type: 'debit' },
  { id: '15', txnId: 'TXN20260524015', user: 'Arun Bose', provider: 'RAZORPAYCROWPEFAST', service: 'LPG Gas Booking', amount: 1102, charges: 18.40, status: 'success', date: '2026-05-24 11:00 AM', type: 'debit' },
];

export const mockGateways: PaymentGateway[] = [
  { id: '1', name: 'RAZORPAY', fee: 3.5, settlement: 'T+1', minAmount: 100, maxAmount: 100000 },
  { id: '2', name: 'PAYULOG', fee: 2.5, settlement: 'T+1', minAmount: 100, maxAmount: 75000 },
  { id: '3', name: 'RAZORPAYCROWPEFAST', fee: 1.67, settlement: 'T+2', minAmount: 100, maxAmount: 50000 },
];

export const mockProviders: Provider[] = [
  { id: '1', name: 'Jodhpur Vidyut Vitran Nigam Ltd', logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=electricity', category: 'electricity', states: ['Rajasthan'], popular: true },
  { id: '2', name: 'Jaipur Municipal Corporation', logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=water', category: 'water', states: ['Rajasthan'], popular: true },
  { id: '3', name: 'IOCL Indane', logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=lpg', category: 'lpg', states: ['All India'], popular: true },
  { id: '4', name: 'Airtel Broadband', logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=broadband', category: 'broadband', states: ['All India'], popular: true },
  { id: '5', name: 'Tata Sky', logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=dth', category: 'dth', states: ['All India'], popular: true },
  { id: '6', name: 'LIC of India', logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=insurance', category: 'insurance', states: ['All India'], popular: true },
  { id: '7', name: 'SBI Loans', logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=loans', category: 'loans', states: ['All India'], popular: true },
  { id: '8', name: 'ICICI Bank Credit Card', logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=creditcard', category: 'credit-card', states: ['All India'], popular: true },
  { id: '9', name: 'BSES Rajdhani Power Ltd', logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=electricity2', category: 'electricity', states: ['Delhi'], popular: false },
  { id: '10', name: 'Mahanagar Gas Ltd', logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=gas', category: 'lpg', states: ['Maharashtra'], popular: false },
  { id: '11', name: 'Jio Fiber', logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=jio', category: 'broadband', states: ['All India'], popular: true },
  { id: '12', name: 'Dish TV', logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=dishtv', category: 'dth', states: ['All India'], popular: false },
  { id: '13', name: 'Bajaj Allianz General Insurance', logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=bajaj', category: 'insurance', states: ['All India'], popular: false },
  { id: '14', name: 'HDFC Personal Loan', logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=hdfc', category: 'loans', states: ['All India'], popular: false },
  { id: '15', name: 'Axis Bank Credit Card', logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=axis', category: 'credit-card', states: ['All India'], popular: false },
];

export const mockBillCategories: BillCategory[] = [
  { id: '1', name: 'Electricity', icon: 'zap', color: '#f59e0b' },
  { id: '2', name: 'Water', icon: 'droplets', color: '#3b82f6' },
  { id: '3', name: 'LPG Gas', icon: 'flame', color: '#ef4444' },
  { id: '4', name: 'Broadband', icon: 'wifi', color: '#8b5cf6' },
  { id: '5', name: 'DTH', icon: 'satellite', color: '#06b6d4' },
  { id: '6', name: 'Landline', icon: 'phone', color: '#10b981' },
  { id: '7', name: 'Insurance', icon: 'shield', color: '#6366f1' },
  { id: '8', name: 'Loans', icon: 'landmark', color: '#ec4899' },
  { id: '9', name: 'Fastag', icon: 'car', color: '#14b8a6' },
  { id: '10', name: 'Credit Card', icon: 'credit-card', color: '#f97316' },
  { id: '11', name: 'Municipal Taxes', icon: 'building', color: '#78716c' },
  { id: '12', name: 'Education Fees', icon: 'graduation-cap', color: '#a855f7' },
  { id: '13', name: 'Housing', icon: 'home', color: '#eab308' },
  { id: '14', name: 'Donations', icon: 'heart', color: '#fb7185' },
  { id: '15', name: 'NPS', icon: 'wallet', color: '#22c55e' },
  { id: '16', name: 'Mobile Recharge', icon: 'smartphone', color: '#0ea5e9' },
];

export const mockComplaints: Complaint[] = [
  { id: '1', ticketId: 'TKT-2026-001', subject: 'Failed Transaction Refund', description: 'TXN20260529003 failed but amount debited', status: 'open', priority: 'high', date: '2026-05-29', category: 'Transaction' },
  { id: '2', ticketId: 'TKT-2026-002', subject: 'Settlement Delay', description: 'Settlement for 25 May not processed yet', status: 'pending', priority: 'urgent', date: '2026-05-28', category: 'Settlement' },
  { id: '3', ticketId: 'TKT-2026-003', subject: 'Wrong Commission Credited', description: 'Commission for Txn ID 1234 less than expected', status: 'resolved', priority: 'medium', date: '2026-05-27', category: 'Commission' },
  { id: '4', ticketId: 'TKT-2026-004', subject: 'API Integration Issue', description: 'BBPS API returning timeout errors', status: 'open', priority: 'high', date: '2026-05-26', category: 'Technical' },
  { id: '5', ticketId: 'TKT-2026-005', subject: 'KYC Update Required', description: 'Documents not showing as verified', status: 'resolved', priority: 'low', date: '2026-05-25', category: 'KYC' },
];

export const mockSettlements: Settlement[] = [
  { id: '1', date: '2026-05-29', amount: 45890, commission: 1606.15, status: 'settled', type: 'credit', provider: 'RAZORPAY', txnCount: 12 },
  { id: '2', date: '2026-05-28', amount: 32500, commission: 812.5, status: 'settled', type: 'credit', provider: 'PAYULOG', txnCount: 8 },
  { id: '3', date: '2026-05-27', amount: 15000, commission: 250.5, status: 'pending', type: 'credit', provider: 'RAZORPAYCROWPEFAST', txnCount: 5 },
  { id: '4', date: '2026-05-26', amount: 67000, commission: 2345, status: 'settled', type: 'credit', provider: 'RAZORPAY', txnCount: 15 },
  { id: '5', date: '2026-05-25', amount: 22100, commission: 552.5, status: 'failed', type: 'credit', provider: 'PAYULOG', txnCount: 7 },
  { id: '6', date: '2026-05-24', amount: 8910, commission: 148.8, status: 'settled', type: 'credit', provider: 'RAZORPAYCROWPEFAST', txnCount: 4 },
];

export const mockNotifications: Notification[] = [
  { id: '1', title: 'Settlement Processed', message: '₹45,890 settled to your bank account', type: 'success', read: false, date: '2026-05-29 10:30 AM' },
  { id: '2', title: 'New Complaint Raised', message: 'Ticket TKT-2026-001 requires your attention', type: 'warning', read: false, date: '2026-05-29 09:15 AM' },
  { id: '3', title: 'KYC Approved', message: 'Your documents have been verified successfully', type: 'success', read: true, date: '2026-05-28 04:00 PM' },
  { id: '4', title: 'Fraud Alert', message: 'Multiple failed attempts detected from IP 103.165.28.236', type: 'error', read: false, date: '2026-05-28 02:30 PM' },
  { id: '5', title: 'API Outage', message: 'BBPS API experiencing intermittent issues', type: 'error', read: true, date: '2026-05-27 11:00 AM' },
  { id: '6', title: 'Commission Credited', message: '₹1,606.15 commission added to your wallet', type: 'info', read: true, date: '2026-05-27 09:00 AM' },
  { id: '7', title: 'Low Balance Warning', message: 'Your cash balance is below ₹100', type: 'warning', read: false, date: '2026-05-26 06:00 PM' },
];

export const mockMonthlyData: MonthlyData[] = [
  { month: 'Jan', volume: 125000, revenue: 4375, success: 145, failed: 8 },
  { month: 'Feb', volume: 145000, revenue: 5075, success: 162, failed: 5 },
  { month: 'Mar', volume: 189000, revenue: 6615, success: 198, failed: 12 },
  { month: 'Apr', volume: 225000, revenue: 7875, success: 235, failed: 7 },
  { month: 'May', volume: 198000, revenue: 6930, success: 210, failed: 10 },
  { month: 'Jun', volume: 245000, revenue: 8575, success: 256, failed: 9 },
  { month: 'Jul', volume: 278000, revenue: 9730, success: 289, failed: 11 },
  { month: 'Aug', volume: 310000, revenue: 10850, success: 312, failed: 6 },
  { month: 'Sep', volume: 295000, revenue: 10325, success: 301, failed: 8 },
  { month: 'Oct', volume: 342000, revenue: 11970, success: 345, failed: 14 },
  { month: 'Nov', volume: 380000, revenue: 13300, success: 378, failed: 9 },
  { month: 'Dec', volume: 420000, revenue: 14700, success: 412, failed: 7 },
];

export const mockProviderUsage: ProviderUsage[] = [
  { name: 'RAZORPAY', value: 55, color: '#6366f1' },
  { name: 'PAYULOG', value: 28, color: '#10b981' },
  { name: 'RAZORPAYCROWPEFAST', value: 17, color: '#f59e0b' },
];

export const mockAEPSDevices: AEPSDevice[] = [
  { id: '1', name: 'Morpho MSO 1300', status: 'disconnected', lastUsed: '2026-05-28 04:30 PM', location: 'Jaipur, Rajasthan' },
];

export const mockComplianceDocs: ComplianceDoc[] = [
  { id: '1', name: 'GST Certificate', type: 'PDF', status: 'verified', uploadedAt: '2026-01-15', size: '1.2 MB' },
  { id: '2', name: 'Aadhaar Card', type: 'PDF', status: 'verified', uploadedAt: '2026-01-15', size: '0.8 MB' },
  { id: '3', name: 'Bank Statement', type: 'PDF', status: 'pending', uploadedAt: '2026-05-20', size: '2.1 MB' },
];

export const mockSessions: Session[] = [
  { id: '1', device: 'Windows PC - Chrome', browser: 'Chrome 125', ip: '103.165.28.236', location: 'Unknown', lastActive: 'Now', current: true },
  { id: '2', device: 'iPhone 15 - Safari', browser: 'Safari 18', ip: '103.165.28.237', location: 'Mumbai, India', lastActive: '2 hours ago', current: false },
  { id: '3', device: 'Android - Chrome', browser: 'Chrome 124', ip: '203.45.12.78', location: 'Delhi, India', lastActive: '1 day ago', current: false },
];

export const mockWalletBalance = {
  balance: 124536.78,
  locked: 25000,
};

export const mockWalletStatement = {
  transactions: [
    { id: '1', description: 'Add Money via RAZORPAY', service: 'Payment Portal', date: '29 May 2026', amount: 5000, type: 'credit' as const, status: 'success' },
    { id: '2', description: 'Wallet Transfer to Priya', service: 'Transfer', date: '29 May 2026', amount: 2500, type: 'debit' as const, status: 'success' },
    { id: '3', description: 'BBPS - Electricity Bill', service: 'Bill Payment', date: '28 May 2026', amount: 2340, type: 'debit' as const, status: 'pending' },
    { id: '4', description: 'AEPS Withdrawal', service: 'AEPS', date: '28 May 2026', amount: 3000, type: 'debit' as const, status: 'success' },
    { id: '5', description: 'Commission Credited', service: 'Commission', date: '27 May 2026', amount: 1250, type: 'credit' as const, status: 'success' },
    { id: '6', description: 'Mobile Recharge', service: 'Recharge', date: '27 May 2026', amount: 399, type: 'debit' as const, status: 'success' },
  ],
  statements: [
    { month: 'January', year: '2026', total: 125000, growth: 12.5 },
    { month: 'February', year: '2026', total: 145000, growth: 16.0 },
    { month: 'March', year: '2026', total: 189000, growth: 30.3 },
    { month: 'April', year: '2026', total: 225000, growth: 19.0 },
    { month: 'May', year: '2026', total: 198000, growth: -12.0 },
  ],
};

export const staticAnalytics = {
  totalTransactions: 3247,
  successTransactions: 3041,
  failedTransactions: 206,
  walletBalance: 89.19,
  revenue: 89450,
  todayVolume: 128940,
  pendingRequests: 23,
  complaints: 5,
  monthlyData: mockMonthlyData,
  volumeTrend: mockMonthlyData.map((m) => ({ date: m.month, value: m.volume })),
  revenueTrend: mockMonthlyData.map((m) => ({ date: m.month, value: m.revenue })),
  providerUsage: mockProviderUsage,
};
