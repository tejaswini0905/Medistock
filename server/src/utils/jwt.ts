import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export interface JwtPayloadData {
  userId: string;
  role: 'admin' | 'staff';
}

export function signJwt(payload: JwtPayloadData, expiresIn = '7d'): string {
  return jwt.sign(payload, env.jwtSecret, { expiresIn });
}

export function verifyJwt<T = JwtPayloadData>(token: string): T {
  return jwt.verify(token, env.jwtSecret) as T;
}


