// ─────────────────────────────────────────────────────────────
// Account input validation (v0.9) — pure, unit-testable.
//
// Usernames: 3–32 chars of [a-z0-9_-], stored lowercase.
//            Lowercasing is canonical (uniqueness is case-insensitive);
//            the charset blocks lookalike spoofing and path/SQL games.
// Passwords: 8–200 chars. No composition rules — length wins
//            (NIST SP 800-63B guidance), and we refuse the handful of
//            passwords that are trivially guessable.
// ─────────────────────────────────────────────────────────────

export const USERNAME_MIN = 3
export const USERNAME_MAX = 32
export const PASSWORD_MIN = 8
export const PASSWORD_MAX = 200

const USERNAME_RE = /^[a-z0-9_-]+$/

const TOP_PASSWORDS = new Set([
  'password', 'password1', 'password123', 'passw0rd', '12345678',
  '123456789', '1234567890', 'qwertyuiop', 'qwerty123', 'letmein123',
  'iloveyou1', 'admin1234', 'welcome123', 'canvix123', 'changeme123',
])

export interface ValidationCheck {
  ok: boolean
  error?: string
}

/** Canonicalize + validate a username. */
export function checkUsername(raw: unknown): ValidationCheck {
  if (typeof raw !== 'string') return { ok: false, error: 'Хэрэглэгчийн нэрээ оруулна уу.' }
  const name = raw.trim().toLowerCase()
  if (name.length < USERNAME_MIN) return { ok: false, error: `Нэр хамгийн багадаа ${USERNAME_MIN} тэмдэгттэй байна.` }
  if (name.length > USERNAME_MAX) return { ok: false, error: `Нэр хамгийн ихдээ ${USERNAME_MAX} тэмдэгттэй байна.` }
  if (!USERNAME_RE.test(name)) {
    return { ok: false, error: 'Нэрд зөвхөн латин үсэг, тоо, зураас болон доогуур зураас ашиглана уу.' }
  }
  if (name.startsWith('-') || name.startsWith('_')) return { ok: false, error: 'Нэр үсэг эсвэл тоогоор эхлэх ёстой.' }
  return { ok: true }
}

/** The canonical stored/compared form of a username. */
export function canonicalUsername(raw: string): string {
  return raw.trim().toLowerCase()
}

export function checkPassword(raw: unknown): ValidationCheck {
  if (typeof raw !== 'string') return { ok: false, error: 'Нууц үгээ оруулна уу.' }
  if (raw.length < PASSWORD_MIN) return { ok: false, error: `Нууц үг хамгийн багадаа ${PASSWORD_MIN} тэмдэгттэй байна.` }
  if (raw.length > PASSWORD_MAX) return { ok: false, error: `Нууц үг хамгийн ихдээ ${PASSWORD_MAX} тэмдэгттэй байна.` }
  if (TOP_PASSWORDS.has(raw.trim().toLowerCase())) {
    return { ok: false, error: 'Энэ нууц үг хэт түгээмэл байна. Таахад хэцүү нууц үг сонгоно уу.' }
  }
  return { ok: true }
}
