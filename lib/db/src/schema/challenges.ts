import {
  boolean,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';
import { createInsertSchema } from 'drizzle-zod';
import { z } from 'zod/v4';

import { users } from './users';

export const challenges = pgTable(
  'challenges',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    title: text('title').notNull(),
    creatorId: uuid('creator_id')
      .notNull()
      .references(() => users.id),
    status: text('status', { enum: ['upcoming', 'active', 'completed'] })
      .notNull()
      .default('upcoming'),
    type: text('type', { enum: ['public', 'private'] })
      .notNull()
      .default('public'),
    targetApps: text('target_apps').array().notNull().default([]),
    durationDays: integer('duration_days').notNull(),
    entryFeeCents: integer('entry_fee_cents').notNull(),
    prizePoolCents: integer('prize_pool_cents').notNull().default(0),
    participantCount: integer('participant_count').notNull().default(0),
    startDate: timestamp('start_date', { withTimezone: true }),
    endDate: timestamp('end_date', { withTimezone: true }),
    payoutQueued: boolean('payout_queued').notNull().default(false),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index('idx_challenges_status_pool').on(t.status, t.prizePoolCents),
    index('idx_challenges_creator').on(t.creatorId),
    index('idx_challenges_start_date').on(t.startDate),
    index('idx_challenges_end_date').on(t.endDate),
  ],
);

export const insertChallengeSchema = createInsertSchema(challenges).omit({ id: true, createdAt: true });
export type InsertChallenge = z.infer<typeof insertChallengeSchema>;
export type Challenge = typeof challenges.$inferSelect;

export const challengeParticipants = pgTable(
  'challenge_participants',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    challengeId: uuid('challenge_id')
      .notNull()
      .references(() => challenges.id),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id),
    status: text('status', { enum: ['active', 'disqualified', 'completed'] })
      .notNull()
      .default('active'),
    streakDays: integer('streak_days').notNull().default(0),
    lastCheckinAt: timestamp('last_checkin_at', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index('idx_participants_challenge_user').on(t.challengeId, t.userId),
    index('idx_participants_user_active').on(t.userId, t.status),
  ],
);

export const insertParticipantSchema = createInsertSchema(challengeParticipants).omit({ id: true, createdAt: true });
export type InsertParticipant = z.infer<typeof insertParticipantSchema>;
export type Participant = typeof challengeParticipants.$inferSelect;

export const dailyCheckins = pgTable(
  'daily_checkins',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    participantId: uuid('participant_id')
      .notNull()
      .references(() => challengeParticipants.id),
    checkinDate: timestamp('checkin_date', { withTimezone: true }).notNull(),
    screenshotUrl: text('screenshot_url'),
    buddyConfirmed: boolean('buddy_confirmed').notNull().default(false),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index('idx_checkins_participant_date').on(t.participantId, t.checkinDate),
  ],
);

export const insertCheckinSchema = createInsertSchema(dailyCheckins).omit({ id: true, createdAt: true });
export type InsertCheckin = z.infer<typeof insertCheckinSchema>;
export type Checkin = typeof dailyCheckins.$inferSelect;
