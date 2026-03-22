/**
 * basiraui/crypto — Hashing & Encryption Utilities
 */

export type HashAlgorithm = "md5" | "sha1" | "sha256" | "sha384" | "sha512";

/** Hash a string and return the hex digest. */
export function hash(data: string, algorithm?: HashAlgorithm): Promise<string>;

/** Hash a binary buffer and return the hex digest. */
export function hashBuffer(data: Uint8Array, algorithm?: HashAlgorithm): Promise<string>;

/** Generate a Version 4 UUID. */
export function uuid(): string;

/** Generate cryptographically secure random bytes. */
export function randomBytes(length: number): Uint8Array;

// ── Symmetric Encryption (AES-256-GCM) ────────────────────────────────────

export interface EncryptedPayload {
  /** Base64-encoded ciphertext. */
  ciphertext: string;
  /** Base64-encoded initialization vector. */
  iv: string;
  /** Base64-encoded authentication tag. */
  tag: string;
}

/** Encrypt plaintext using AES-256-GCM. */
export function encrypt(plaintext: string, key: string): Promise<EncryptedPayload>;

/** Decrypt an AES-256-GCM payload. */
export function decrypt(payload: EncryptedPayload, key: string): Promise<string>;

/** Derive a key from a password using PBKDF2. */
export function deriveKey(
  password: string,
  salt: string,
  options?: { iterations?: number; keyLength?: number },
): Promise<string>;
