import { create } from 'zustand';

export interface Challenge {
  id: string;
  title: string;
  creatorName: string;
  durationDays: number;
  entryFeeCents: number;
  targetApps: string[];
  status: 'upcoming' | 'active' | 'completed';
  type: 'public' | 'private' | 'solo';
  prizePoolCents: number;
  participants: number;
  daysLeft: number;
  streakDays: number;
  isJoined: boolean;
  startDate: string;
  endDate: string;
  inviteCode?: string;
}

const MOCK_CHALLENGES: Challenge[] = [
  {
    id: '1',
    title: '7-Day Instagram Detox',
    creatorName: 'sarah_m',
    durationDays: 7,
    entryFeeCents: 1000,
    targetApps: ['instagram', 'facebook'],
    status: 'active',
    type: 'public',
    prizePoolCents: 24700,
    participants: 28,
    daysLeft: 4,
    streakDays: 3,
    isJoined: true,
    startDate: new Date(Date.now() - 3 * 86400000).toISOString(),
    endDate: new Date(Date.now() + 4 * 86400000).toISOString(),
  },
  {
    id: '2',
    title: '14-Day Total Detox',
    creatorName: 'mike_quiet',
    durationDays: 14,
    entryFeeCents: 2500,
    targetApps: ['instagram', 'tiktok', 'twitter'],
    status: 'active',
    type: 'public',
    prizePoolCents: 87500,
    participants: 38,
    daysLeft: 11,
    streakDays: 0,
    isJoined: false,
    startDate: new Date(Date.now() - 3 * 86400000).toISOString(),
    endDate: new Date(Date.now() + 11 * 86400000).toISOString(),
  },
  {
    id: '3',
    title: '3-Day TikTok Break',
    creatorName: 'jess_zen',
    durationDays: 3,
    entryFeeCents: 500,
    targetApps: ['tiktok'],
    status: 'upcoming',
    type: 'public',
    prizePoolCents: 5000,
    participants: 12,
    daysLeft: 3,
    streakDays: 0,
    isJoined: false,
    startDate: new Date(Date.now() + 86400000).toISOString(),
    endDate: new Date(Date.now() + 4 * 86400000).toISOString(),
  },
  {
    id: '4',
    title: '30-Day Screen Free Month',
    creatorName: 'david_c',
    durationDays: 30,
    entryFeeCents: 5000,
    targetApps: ['instagram', 'tiktok', 'twitter', 'youtube', 'facebook', 'snapchat'],
    status: 'active',
    type: 'public',
    prizePoolCents: 175000,
    participants: 41,
    daysLeft: 24,
    streakDays: 0,
    isJoined: false,
    startDate: new Date(Date.now() - 6 * 86400000).toISOString(),
    endDate: new Date(Date.now() + 24 * 86400000).toISOString(),
  },
  {
    id: '5',
    title: 'Reddit-Free Weekend',
    creatorName: 'anon_77',
    durationDays: 3,
    entryFeeCents: 200,
    targetApps: ['reddit'],
    status: 'completed',
    type: 'public',
    prizePoolCents: 3200,
    participants: 18,
    daysLeft: 0,
    streakDays: 3,
    isJoined: true,
    startDate: new Date(Date.now() - 10 * 86400000).toISOString(),
    endDate: new Date(Date.now() - 7 * 86400000).toISOString(),
  },
];

interface ChallengeStore {
  challenges: Challenge[];
  joinChallenge: (id: string, feeCents: number) => void;
  addChallenge: (c: Challenge) => void;
  checkIn: (id: string) => void;
}

export const useChallengeStore = create<ChallengeStore>((set) => ({
  challenges: MOCK_CHALLENGES,
  joinChallenge: (id, feeCents) =>
    set((state) => ({
      challenges: state.challenges.map((c) =>
        c.id === id
          ? { ...c, isJoined: true, participants: c.participants + 1, prizePoolCents: c.prizePoolCents + feeCents }
          : c,
      ),
    })),
  addChallenge: (c) => set((state) => ({ challenges: [c, ...state.challenges] })),
  checkIn: (id) =>
    set((state) => ({
      challenges: state.challenges.map((c) =>
        c.id === id ? { ...c, streakDays: c.streakDays + 1 } : c,
      ),
    })),
}));
