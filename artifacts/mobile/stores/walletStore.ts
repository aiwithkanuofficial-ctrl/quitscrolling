import { create } from 'zustand';

export interface Transaction {
  id: string;
  type: 'entry_fee' | 'winnings' | 'withdrawal' | 'refund';
  amountCents: number;
  challengeTitle: string;
  createdAt: string;
}

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', type: 'winnings', amountCents: 8700, challengeTitle: '7-Day Instagram Detox', createdAt: new Date(Date.now() - 2 * 86400000).toISOString() },
  { id: '2', type: 'entry_fee', amountCents: -2500, challengeTitle: '14-Day Total Detox', createdAt: new Date(Date.now() - 5 * 86400000).toISOString() },
  { id: '3', type: 'winnings', amountCents: 15200, challengeTitle: '30-Day Screen Free', createdAt: new Date(Date.now() - 12 * 86400000).toISOString() },
  { id: '4', type: 'entry_fee', amountCents: -1000, challengeTitle: '7-Day Instagram Detox', createdAt: new Date(Date.now() - 20 * 86400000).toISOString() },
  { id: '5', type: 'withdrawal', amountCents: -10000, challengeTitle: 'Withdrawal to bank', createdAt: new Date(Date.now() - 25 * 86400000).toISOString() },
  { id: '6', type: 'winnings', amountCents: 5800, challengeTitle: 'Reddit-Free Weekend', createdAt: new Date(Date.now() - 35 * 86400000).toISOString() },
  { id: '7', type: 'entry_fee', amountCents: -500, challengeTitle: 'Reddit-Free Weekend', createdAt: new Date(Date.now() - 40 * 86400000).toISOString() },
  { id: '8', type: 'refund', amountCents: 200, challengeTitle: '3-Day TikTok Break', createdAt: new Date(Date.now() - 50 * 86400000).toISOString() },
];

interface WalletStore {
  balanceCents: number;
  pendingCents: number;
  totalEarnedCents: number;
  totalStakedCents: number;
  transactions: Transaction[];
  addTransaction: (t: Transaction) => void;
  deductStake: (amountCents: number, challengeTitle: string) => void;
  addWinnings: (amountCents: number, challengeTitle: string) => void;
  withdraw: (amountCents: number) => void;
}

export const useWalletStore = create<WalletStore>((set) => ({
  balanceCents: 16200,
  pendingCents: 8700,
  totalEarnedCents: 34500,
  totalStakedCents: 15800,
  transactions: MOCK_TRANSACTIONS,
  addTransaction: (t) => set((state) => ({ transactions: [t, ...state.transactions] })),
  deductStake: (amountCents, challengeTitle) =>
    set((state) => {
      const t: Transaction = {
        id: Date.now().toString(),
        type: 'entry_fee',
        amountCents: -amountCents,
        challengeTitle,
        createdAt: new Date().toISOString(),
      };
      return {
        balanceCents: state.balanceCents - amountCents,
        totalStakedCents: state.totalStakedCents + amountCents,
        transactions: [t, ...state.transactions],
      };
    }),
  addWinnings: (amountCents, challengeTitle) =>
    set((state) => {
      const t: Transaction = {
        id: Date.now().toString(),
        type: 'winnings',
        amountCents,
        challengeTitle,
        createdAt: new Date().toISOString(),
      };
      return {
        balanceCents: state.balanceCents + amountCents,
        totalEarnedCents: state.totalEarnedCents + amountCents,
        transactions: [t, ...state.transactions],
      };
    }),
  withdraw: (amountCents) =>
    set((state) => {
      const t: Transaction = {
        id: Date.now().toString(),
        type: 'withdrawal',
        amountCents: -amountCents,
        challengeTitle: 'Withdrawal to bank',
        createdAt: new Date().toISOString(),
      };
      return {
        balanceCents: state.balanceCents - amountCents,
        transactions: [t, ...state.transactions],
      };
    }),
}));
