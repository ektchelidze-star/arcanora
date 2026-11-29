import { randomBytes, scrypt as scryptCb, timingSafeEqual, type ScryptOptions } from "node:crypto";

/** Password hashing with scrypt (built into Node; OWASP-recommended parameters N=2^15, r=8, p=1). */
const PARAMS: ScryptOptions = { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
const KEYLEN = 64;

const scrypt = (pw: string, salt: Buffer) =>
  new Promise<Buffer>((resolve, reject) => scryptCb(pw, salt, KEYLEN, PARAMS, (e, k) => (e ? reject(e) : resolve(k))));

export async function hashPassword(pw: string): Promise<string> {
  const salt = randomBytes(16);
  const key = await scrypt(pw.normalize("NFKC"), salt);
  return `scrypt$${PARAMS.N}$${salt.toString("base64")}$${key.toString("base64")}`;
}

export async function verifyPassword(pw: string, stored: string): Promise<boolean> {
  const [alg, , saltB64, keyB64] = stored.split("$");
  if (alg !== "scrypt") return false;
  const key = await scrypt(pw.normalize("NFKC"), Buffer.from(saltB64, "base64"));
  const expected = Buffer.from(keyB64, "base64");
  return key.length === expected.length && timingSafeEqual(key, expected);
}
