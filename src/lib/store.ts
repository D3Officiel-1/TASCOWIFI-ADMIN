import { Voucher, Policy, Batch } from './types';

const INITIAL_POLICIES: Policy[] = [
  { id: '1', name: 'Standard 1H', durationMinutes: 60, bandwidthDownKbps: 5120, bandwidthUpKbps: 2048, maxDevices: 1 },
  { id: '2', name: 'Premium 24H', durationMinutes: 1440, bandwidthDownKbps: 10240, bandwidthUpKbps: 5120, maxDevices: 3 },
  { id: '3', name: 'Guest 30M', durationMinutes: 30, bandwidthDownKbps: 2048, bandwidthUpKbps: 1024, maxDevices: 1 },
];

export const getPolicies = (): Policy[] => {
  if (typeof window === 'undefined') return INITIAL_POLICIES;
  const saved = localStorage.getItem('voucher_policies');
  return saved ? JSON.parse(saved) : INITIAL_POLICIES;
};

export const savePolicies = (policies: Policy[]) => {
  localStorage.setItem('voucher_policies', JSON.stringify(policies));
};

export const getBatches = (): Batch[] => {
  if (typeof window === 'undefined') return [];
  const saved = localStorage.getItem('voucher_batches');
  return saved ? JSON.parse(saved) : [];
};

export const getVouchers = (): Voucher[] => {
  if (typeof window === 'undefined') return [];
  const saved = localStorage.getItem('voucher_list');
  return saved ? JSON.parse(saved) : [];
};

export const saveVouchersBatch = (vouchers: Voucher[], batch: Batch) => {
  const currentVouchers = getVouchers();
  const currentBatches = getBatches();
  localStorage.setItem('voucher_list', JSON.stringify([...currentVouchers, ...vouchers]));
  localStorage.setItem('voucher_batches', JSON.stringify([...currentBatches, batch]));
};