/**
 * What the owner signs in with: an email address or a Nigerian phone number.
 * One spelling is stored, so "+234 802 540 1891" and "08025401891" are the
 * same account. Plain ESM: scripts/create-admin.mjs uses it too.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^0\d{10}$/;

export function normaliseLoginId(value) {
  const v = String(value ?? "").trim().toLowerCase();
  if (v.includes("@")) return v;
  return v.replace(/[\s().-]/g, "").replace(/^(?:\+|00)?2340?(?=\d{10}$)/, "0");
}

export function isLoginId(value) {
  return value.length <= 254 && (EMAIL_RE.test(value) || PHONE_RE.test(value));
}
