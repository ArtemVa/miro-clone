import { randomBytes, scrypt } from 'node:crypto';
import { promisify } from 'node:util';

const scryptAsync = promisify(scrypt);

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString('hex');

  const hash = (await scryptAsync(password, salt, 64)) as Buffer;
  return salt + ':' + hash.toString('hex');
}

export async function verifyPassword(password: string, storedHash: string): Promise<boolean> {
  const [salt, hash] = storedHash.split(':');
  const currentPasswordHash = (await scryptAsync(password, salt, 64)) as Buffer;
  const isVerify = currentPasswordHash.toString('hex') === hash;
  return isVerify;
}
