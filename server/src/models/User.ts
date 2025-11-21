import pool from '../config/db.js';
import { User } from '../types/index.js';

export const createUser = async (
  businessName: string,
  officeAddress: string,
  postCode: string,
  email: string,
  hashedPassword: string
): Promise<User> => {
  const [result] = await pool.execute(
    'INSERT INTO users (business_name, office_address, post_code, email, password) VALUES (?, ?, ?, ?, ?)',
    [businessName, officeAddress, postCode, email, hashedPassword]
  ) as any;

  const [users] = await pool.execute(
    'SELECT id, business_name, office_address, post_code, email FROM users WHERE id = ?',
    [result.insertId]
  ) as any;

  return users[0];
};

export const getUserByEmail = async (email: string): Promise<User | null> => {
  const [users] = await pool.execute(
    'SELECT * FROM users WHERE email = ?',
    [email]
  ) as any;

  return users[0] || null;
};

export const getUserById = async (id: number): Promise<User | null> => {
  const [users] = await pool.execute(
    'SELECT id, business_name, office_address, post_code, email FROM users WHERE id = ?',
    [id]
  ) as any;

  return users[0] || null;
};

