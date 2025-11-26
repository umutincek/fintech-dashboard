// --- Enums ---
export enum KycStatus {
  UNKNOWN = 'UNKNOWN',
  UNVERIFIED = 'UNVERIFIED',
  VERIFIED = 'VERIFIED',
  CONTRACTED = 'CONTRACTED',
}

export enum TransactionType {
  DEBIT = 'DEBIT',
  CREDIT = 'CREDIT',
}

export enum TransferDirection {
  INCOMING = 'INCOMING',
  OUTGOING = 'OUTGOING',
}

// --- Common ---
export interface Address {
  country: string;
  city: string;
  postalCode: string;
  line1: string;
}

export interface PaginationParams {
  page: number;
  pageSize: number;
}

export interface PaginatedResponse<T> {
  page: number;
  pageSize: number;
  total: number;
  data: T[];
}

// --- Models ---
export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  walletNumber?: string;
  nationalId: number;
  dateOfBirth: string; // YYYY-MM-DD
  address: Address;
  kycStatus: KycStatus;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Wallet {
  customerId: string;
  currency: string;
  balance: number;
  dailyLimit: number;
  monthlyLimit: number;
}

export interface Transaction {
  id: string;
  customerId: string;
  type: TransactionType;
  amount: number;
  currency: string;
  description: string;
  transferDirection: TransferDirection;
  merchantName?: string;
  receiverName?: string;
  receiverWalletNumber?: string;
  createdAt: string;
}

// --- API Request Types ---
export interface CreateCustomerRequest {
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  nationalId: number;
  address: Address;
}

export interface UpdateCustomerRequest extends CreateCustomerRequest {
  kycStatus?: KycStatus;
  isActive?: boolean;
}

export interface UpdateWalletLimitRequest {
  dailyLimit: number;
  monthlyLimit: number;
}