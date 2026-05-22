import rateLimit from 'express-rate-limit';

const message = { error: 'Too many requests — please try again later.' };

export const defaultLimiter = rateLimit({
  windowMs: 60_000,
  limit: 120,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message,
});

export const strictLimiter = rateLimit({
  windowMs: 60_000,
  limit: 20,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message,
});

export const walletLimiter = rateLimit({
  windowMs: 24 * 60 * 60_000,
  limit: 3,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Withdrawal limit reached (3 per day).' },
});
