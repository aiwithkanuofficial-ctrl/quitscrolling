# QuitScroll

A React Native Expo mobile app where users stake real money to quit social media for N days. Stake, compete, and get paid to go clean.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Mobile: Expo 54 + Expo Router v6 (file-based routing)
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- State: Zustand + AsyncStorage (mock data, no backend required)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/mobile/` — main Expo mobile app
- `artifacts/mobile/app/` — all screens (Expo Router file-based routing)
- `artifacts/mobile/constants/theme.ts` — design tokens (colors, spacing, radius)
- `artifacts/mobile/constants/apps.ts` — social app definitions
- `artifacts/mobile/components/ui/` — shared UI components
- `artifacts/mobile/components/challenges/` — challenge-specific components
- `artifacts/mobile/stores/` — Zustand stores (challengeStore, walletStore)
- `artifacts/mobile/context/AuthContext.tsx` — auth + user state (AsyncStorage)

## Architecture decisions

- **Mock-first**: All data is mock (no backend calls). Stores are Zustand with AsyncStorage persistence.
- **Design system**: Space Grotesk (all UI text) + Space Mono (all numbers). Electric lime (#D4FF00) as sole accent. Deep navy-black (#080810) background.
- **5 tabs**: Home, Challenges, Leaderboard, Wallet, Profile. Tab index screen redirects to home.
- **Flat UI**: No gradients, no shadows, no blur. Cool-tinted dark cards with `#1E1E38` borders.
- **Invite flow**: Share.share() + expo-clipboard for invite link sharing from challenge detail and profile screens.

## Product

- Users create or join challenges to quit specific social media apps for N days
- Entry fees are pooled; winners split the prize pool
- Daily check-in with Screen Time screenshot + optional buddy confirmation
- Leaderboard with league tiers (Stone → Diamond)
- Wallet with transaction history, withdrawals, balance tracking
- Profile tab with stats, history, invite friends, and settings

## User preferences

- No shadows, no gradients, no blur effects anywhere
- Space Grotesk for all UI text; Space Mono for all numbers (monospace)
- Lime (#D4FF00) is the sole accent color — used sparingly
- Dark mode only: bg #080810, card #111124, border #1E1E38
- Generous whitespace, flat card-based layout
- Robinhood/BeReal/Notion aesthetic

## Gotchas

- `app/(tabs)/index.tsx` is a redirect to `/home` — it must have `href: null` in the tabs layout to avoid appearing as a tab icon
- `useNativeDriver` is not supported on web — all Animated usage falls back to JS-based animation (expected warning)
- `expo-clipboard` must be a direct dep (not indirect) for Metro to resolve it — it's in `dependencies`
- Font aliases: `SpaceGrotesk-Regular`, `SpaceGrotesk-Medium`, `SpaceGrotesk-SemiBold`, `SpaceGrotesk-Bold`, `SpaceMono-Regular`, `SpaceMono-Bold`

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
