export const ROUTES = {
  LOGIN: '/login',
  OTP_VERIFY: '/otp-verify',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  DASHBOARD: '/dashboard',
  ANALYTICS: '/analytics',
  WALLET: '/wallet',
  ADD_MONEY: '/add-money',
  WALLET_TRANSFER: '/wallet-transfer',
  AEPS: '/aeps',
  BBPS: '/bbps',
  QR_SCANNER: '/qr-scanner',
  REPORTS: '/reports',
  COMPLAINTS: '/complaints',
  COMPLIANCE: '/compliance',
  SECURITY: '/security',
  SETTLEMENT: '/settlement',
  RECHARGE: '/recharge',
  DTH: '/dth',
  FASTAG: '/fastag',
  INSURANCE: '/insurance',
  LOANS: '/loans',
  CREDIT_CARD: '/credit-card',
  MUNICIPAL_TAXES: '/municipal-taxes',
  EDUCATION_FEES: '/education-fees',
  SETTINGS: '/settings',
} as const

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    VERIFY_OTP: '/auth/verify-otp',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    REFRESH: '/auth/refresh',
    LOGOUT: '/auth/logout',
  },
  WALLET: {
    BALANCE: '/wallet/balance',
    ADD_MONEY: '/wallet/add-money',
    TRANSFER: '/wallet/transfer',
    TRANSACTIONS: '/wallet/transactions',
    STATEMENTS: '/wallet/statements',
  },
  SERVICES: {
    RECHARGE: '/services/recharge',
    DTH: '/services/dth',
    FASTAG: '/services/fastag',
    INSURANCE: '/services/insurance',
    LOANS: '/services/loans',
    CREDIT_CARD: '/services/credit-card',
    MUNICIPAL_TAXES: '/services/municipal-taxes',
    EDUCATION_FEES: '/services/education-fees',
  },
  BBPS: {
    CATEGORIES: '/bbps/categories',
    PROVIDERS: '/bbps/providers',
    FETCH_BILL: '/bbps/fetch-bill',
    PAY_BILL: '/bbps/pay-bill',
  },
  AEPS: {
    CONNECT: '/aeps/connect',
    WITHDRAW: '/aeps/withdraw',
    BALANCE_ENQUIRY: '/aeps/balance-enquiry',
  },
  REPORTS: '/reports',
  COMPLAINTS: '/complaints',
  COMPLIANCE: '/compliance',
  SETTLEMENT: '/settlement',
  NOTIFICATIONS: '/notifications',
} as const

export const QUERY_KEYS = {
  AUTH: {
    USER: ['auth', 'user'] as const,
    SESSION: ['auth', 'session'] as const,
  },
  WALLET: {
    BALANCE: ['wallet', 'balance'] as const,
    TRANSACTIONS: ['wallet', 'transactions'] as const,
    STATEMENTS: ['wallet', 'statements'] as const,
  },
  SERVICES: {
    PROVIDERS: ['services', 'providers'] as const,
    PLANS: (service: string) => ['services', service, 'plans'] as const,
  },
  BBPS: {
    CATEGORIES: ['bbps', 'categories'] as const,
    PROVIDERS: ['bbps', 'providers'] as const,
    BILL: (consumerNumber: string) => ['bbps', 'bill', consumerNumber] as const,
  },
  SETTLEMENTS: ['settlements'] as const,
  COMPLAINTS: ['complaints'] as const,
  NOTIFICATIONS: ['notifications'] as const,
  ANALYTICS: ['analytics'] as const,
} as const

export const STALE_TIMES = {
  DEFAULT: 30 * 1000,
  FREQUENT: 10 * 1000,
  INFREQUENT: 5 * 60 * 1000,
  LONG: 30 * 60 * 1000,
} as const
