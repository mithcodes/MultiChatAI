import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import db from "./db.js";

const SECRET_KEY = process.env.SECRET_KEY || "your-secret-key-change-this-in-production";
const ALGORITHM = "HS256";
const TOKEN_EXPIRE_MINUTES = parseInt(process.env.ACCESS_TOKEN_EXPIRE_MINUTES || "30", 10);

// ── Password helpers ───────────────────────────────────────────────────────────

export function hashPassword(plain) {
  return bcrypt.hashSync(plain, 10);
}

export function verifyPassword(plain, hashed) {
  // bcryptjs hashes
  if (hashed.startsWith("$2")) {
    return bcrypt.compareSync(plain, hashed);
  }
  // Legacy Python fallback format (salt + pbkdf2 hex)
  if (hashed.length === 96) {
    const salt = hashed.slice(0, 32);
    const storedHash = hashed.slice(32);
    const derived = crypto
      .pbkdf2Sync(plain, salt, 100000, 32, "sha256")
      .toString("hex");
    return derived === storedHash;
  }
  return false;
}

// ── JWT helpers ────────────────────────────────────────────────────────────────

export function createAccessToken(payload, expiresInMinutes = TOKEN_EXPIRE_MINUTES) {
  return jwt.sign(payload, SECRET_KEY, {
    algorithm: ALGORITHM,
    expiresIn: `${expiresInMinutes}m`,
  });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, SECRET_KEY, { algorithms: [ALGORITHM] });
  } catch {
    return null;
  }
}

// ── Token blacklist ────────────────────────────────────────────────────────────

export function blacklistToken(token) {
  db.prepare("INSERT OR IGNORE INTO blacklisted_tokens (token) VALUES (?)").run(token);
}

export function isTokenBlacklisted(token) {
  return !!db.prepare("SELECT 1 FROM blacklisted_tokens WHERE token = ?").get(token);
}

// ── Password reset ─────────────────────────────────────────────────────────────

export function createResetToken(userId) {
  // Invalidate existing unused tokens
  db.prepare(
    "UPDATE password_reset_tokens SET used = 1 WHERE user_id = ? AND used = 0"
  ).run(userId);

  const token = crypto.randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + 3600_000).toISOString(); // 1 hour

  db.prepare(
    "INSERT INTO password_reset_tokens (token, user_id, expires_at) VALUES (?, ?, ?)"
  ).run(token, userId, expiresAt);

  return token;
}

export function verifyResetToken(token) {
  return db.prepare(
    `SELECT * FROM password_reset_tokens
     WHERE token = ? AND used = 0 AND expires_at > datetime('now')`
  ).get(token);
}

// ── Auth middleware ─────────────────────────────────────────────────────────────

export function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ detail: "Missing authentication token" });
  }

  const token = authHeader.slice(7);

  if (isTokenBlacklisted(token)) {
    return res.status(401).json({ detail: "Token has been invalidated. Please login again." });
  }

  const payload = verifyToken(token);
  if (!payload || !payload.sub) {
    return res.status(401).json({ detail: "Invalid authentication credentials" });
  }

  const user = db.prepare("SELECT * FROM users WHERE username = ?").get(payload.sub);
  if (!user) {
    return res.status(401).json({ detail: "User not found" });
  }

  req.user = user;
  req.token = token;
  next();
}

// ── User response helper ───────────────────────────────────────────────────────

export function userResponse(user) {
  return {
    id: user.id,
    email: user.email,
    username: user.username,
    full_name: user.full_name,
    is_active: !!user.is_active,
    created_at: user.created_at,
  };
}
