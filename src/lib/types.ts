export type VoucherStatus = 'active' | 'used' | 'expired';

export interface Policy {
  id: string;
  name: string;
  durationMinutes: number;
  bandwidthDownKbps: number;
  bandwidthUpKbps: number;
  maxDevices: number;
}

export interface Voucher {
  id: string;
  code: string;
  policyId: string;
  batchId: string;
  status: VoucherStatus;
  createdAt: string;
  usedAt?: string;
  expiresAt: string;
}

export interface Batch {
  id: string;
  name: string;
  policyId: string;
  count: number;
  createdAt: string;
}