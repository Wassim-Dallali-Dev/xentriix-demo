import pool from '../config/db.js';
import crypto from 'crypto';

export interface RefreshToken {
  id: number;
  user_id: number;
  token: string;
  expires_at: Date;
  created_at: Date;
}

export const createRefreshToken = async (userId: number, expiresInDays: number = 7): Promise<string> => {
  // Generate a secure random token
  const token = crypto.randomBytes(64).toString('hex');
  
  // Calculate expiration date
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + expiresInDays);

  // Insert token into database
  await pool.execute(
    'INSERT INTO refresh_tokens (user_id, token, expires_at) VALUES (?, ?, ?)',
    [userId, token, expiresAt]
  );

  return token;
};

export const getRefreshToken = async (token: string): Promise<RefreshToken | null> => {
  const [tokens] = await pool.execute(
    'SELECT * FROM refresh_tokens WHERE token = ? AND expires_at > NOW()',
    [token]
  ) as any;

  return tokens[0] || null;
};

export const deleteRefreshToken = async (token: string): Promise<void> => {
  await pool.execute(
    'DELETE FROM refresh_tokens WHERE token = ?',
    [token]
  );
};

export const deleteAllUserRefreshTokens = async (userId: number): Promise<void> => {
  await pool.execute(
    'DELETE FROM refresh_tokens WHERE user_id = ?',
    [userId]
  );
};

export const deleteExpiredTokens = async (): Promise<void> => {
  await pool.execute(
    'DELETE FROM refresh_tokens WHERE expires_at < NOW()'
  );
};

