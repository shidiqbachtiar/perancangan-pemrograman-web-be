import 'dotenv/config';

const secret = process.env.JWT_SECRET;
if (!secret?.trim()) {
  throw new Error('JWT_SECRET wajib diatur.');
}

export const JWT_SECRET = secret;
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? '1d';
