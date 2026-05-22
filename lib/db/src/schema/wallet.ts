import { index, integer, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';
import { createInsertSchema } from 'drizzle-zod';
import { z } from 'zod/v4';

import { users } from './users';
import { challenges } from './challenges';

export const wallets = pgTable(
  'wallets',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
      .notNull()
      .unique()
      .references(() => users.id),
    balanceCents: integer('balance_cents').notNull().default(0),
    totalEarnedCents: integer('total_earned_cents').notNull().default(0),
    totalStakedCents: integer('total_staked_cents').notNull().default(0),
    pendingCents: integer('pending_cents').notNull().default(0),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index('idx_wallets_user').on(t.userId),
  ],
);

export const insertWalletSchema = createInsertSchema(wallets).omit({ id: true, updatedAt: true });
export type InsertWallet = z.infer<typeof insertWalletSchema>;
export type Wallet = typeof wallets.$inferSelect;

export const transactions = pgTable(
  'transactions',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id),
    type: text('type', { enum: ['entry_fee', 'winnings', 'withdrawal', 'refund'] }).notNull(),
    amountCents: integer('amount_cents').notNull(),
    challengeId: uuid('challenge_id').references(() => challenges.id),
    description: text('description'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index('idx_transactions_user_created').on(t.userId, t.createdAt),
    index('idx_transactions_challenge').on(t.challengeId),
  ],
);

export const insertTransactionSchema = createInsertSchema(transactions).omit({ id: true, createdAt: true });
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type Transaction = typeof transactions.$inferSelect;
