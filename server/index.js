import "dotenv/config";
import express from "express";
import cors from "cors";
import { OAuth2Client } from "google-auth-library";

import db from "./db.js";
import {
  hashPassword,
  verifyPassword,
  createAccessToken,
  blacklistToken,
  isTokenBlacklisted,
  createResetToken,
  verifyResetToken,
  authMiddleware,
  userResponse,
} from "./auth.js";
import { AI_PROVIDERS, SYSTEM_PROMPT, OPENROUTER_BASE } from "./providers.js";

const app = express();
const PORT = parseInt(process.env.PORT || "8000", 10);

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || "";
const OPENROUTER_MODEL = process.env.OPENROUTER_MODEL || "openrouter/auto";
const OPENROUTER_IMAGE_MODEL = process.env.OPENROUTER_IMAGE_MODEL || "openai/dall-e-3";

// ── Middleware ──────────────────────────────────────────────────────────────────

app.use(express.json());
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      "http://localhost:5175",
      "http://127.0.0.1:5175",
      "http://localhost:3000",
    ],
    credentials: true,
  })
);

// ═══════════════════════════════════════════════════════════════════════════════
//  ROOT
// ═══════════════════════════════════════════════════════════════════════════════

app.get("/", (_req, res) => {
  res.json({
    message: "Softleo Ai API",
    version: "1.0.0",
    status: "running",
    docs: "/docs",
  });
});

// ═══════════════════════════════════════════════════════════════════════════════
//  AUTH — signup / signin / signout / google / forgot‑password / reset‑password
// ═══════════════════════════════════════════════════════════════════════════════

// ── POST /auth/signup ──────────────────────────────────────────────────────────
app.post("/auth/signup", (req, res) => {
  const { full_name, email, password, confirm_password } = req.body;

  if (!full_name || !email || !password || !confirm_password) {
    return res.status(400).json({ detail: "All fields are required" });
  }
  if (password.length < 6) {
    return res.status(400).json({ detail: "Password must be at least 6 characters" });
  }
  if (password !== confirm_password) {
    return res.status(400).json({ detail: "Passwords do not match" });
  }

  const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
  if (existing) {
    return res.status(400).json({ detail: "Email already registered" });
  }

  // Auto-generate unique username from email
  const baseUsername = email.split("@")[0].toLowerCase();
  let username = baseUsername;
  let counter = 1;
  while (db.prepare("SELECT id FROM users WHERE username = ?").get(username)) {
    username = `${baseUsername}${counter}`;
    counter++;
  }

  const hashed = hashPassword(password);
  const result = db
    .prepare(
      "INSERT INTO users (full_name, email, username, hashed_password) VALUES (?, ?, ?, ?)"
    )
    .run(full_name, email, username, hashed);

  const user = db.prepare("SELECT * FROM users WHERE id = ?").get(result.lastInsertRowid);
  const accessToken = createAccessToken({ sub: user.username });

  res.status(201).json({
    access_token: accessToken,
    token_type: "bearer",
    user: userResponse(user),
  });
});

// ── POST /auth/google ──────────────────────────────────────────────────────────
app.post("/auth/google", async (req, res) => {
  const { token } = req.body;
  if (!token) {
    return res.status(400).json({ detail: "Google token is required" });
  }

  try {
    const client = new OAuth2Client();
    const ticket = await client.verifyIdToken({
      idToken: token,
      // In production, specify your CLIENT_ID here
    });
    const payload = ticket.getPayload();
    const email = payload.email;
    const fullName = payload.name || "";

    if (!email) {
      return res.status(400).json({ detail: "Could not extract email from Google token" });
    }

    let user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);

    if (!user) {
      const baseUsername = email.split("@")[0].toLowerCase();
      let username = baseUsername;
      let counter = 1;
      while (db.prepare("SELECT id FROM users WHERE username = ?").get(username)) {
        username = `${baseUsername}${counter}`;
        counter++;
      }
      const hashed = hashPassword("google_oauth_placeholder");
      db.prepare(
        "INSERT INTO users (email, username, full_name, hashed_password) VALUES (?, ?, ?, ?)"
      ).run(email, username, fullName, hashed);
      user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
    }

    const accessToken = createAccessToken({ sub: user.username });
    res.json({
      access_token: accessToken,
      token_type: "bearer",
      user: userResponse(user),
    });
  } catch (err) {
    if (err.message?.includes("Token used too late") || err.message?.includes("Invalid token")) {
      return res.status(401).json({ detail: `Invalid Google token: ${err.message}` });
    }
    res.status(500).json({ detail: `Error during Google authentication: ${err.message}` });
  }
});

// ── POST /auth/register (alternative) ──────────────────────────────────────────
app.post("/auth/register", (req, res) => {
  const { email, username, password } = req.body;

  if (!email || !username || !password) {
    return res.status(400).json({ detail: "email, username and password are required" });
  }

  if (db.prepare("SELECT id FROM users WHERE email = ?").get(email)) {
    return res.status(400).json({ detail: "Email already registered" });
  }
  if (db.prepare("SELECT id FROM users WHERE username = ?").get(username)) {
    return res.status(400).json({ detail: "Username already taken" });
  }

  const hashed = hashPassword(password);
  const result = db
    .prepare("INSERT INTO users (email, username, hashed_password) VALUES (?, ?, ?)")
    .run(email, username, hashed);
  const user = db.prepare("SELECT * FROM users WHERE id = ?").get(result.lastInsertRowid);

  res.status(201).json(userResponse(user));
});

// ── POST /auth/signin ──────────────────────────────────────────────────────────
app.post("/auth/signin", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ detail: "Email and password are required" });
  }

  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
  if (!user || !verifyPassword(password, user.hashed_password)) {
    return res.status(401).json({ detail: "Incorrect email or password" });
  }

  const accessToken = createAccessToken({ sub: user.username });
  res.json({
    access_token: accessToken,
    token_type: "bearer",
    user: userResponse(user),
  });
});

// ── POST /auth/signout ─────────────────────────────────────────────────────────
app.post("/auth/signout", authMiddleware, (req, res) => {
  if (isTokenBlacklisted(req.token)) {
    return res.status(400).json({ detail: "Token already invalidated" });
  }
  blacklistToken(req.token);
  res.json({ message: "Successfully logged out" });
});

// ── GET /auth/me ───────────────────────────────────────────────────────────────
app.get("/auth/me", authMiddleware, (req, res) => {
  res.json(userResponse(req.user));
});

// ── GET /auth/me/alt ───────────────────────────────────────────────────────────
app.get("/auth/me/alt", authMiddleware, (req, res) => {
  res.json(userResponse(req.user));
});

// ── GET /protected ─────────────────────────────────────────────────────────────
app.get("/protected", authMiddleware, (req, res) => {
  res.json({
    message: `Hello ${req.user.username}! This is a protected route.`,
    user_id: req.user.id,
    user_email: req.user.email,
  });
});

// ── POST /auth/forgot-password ─────────────────────────────────────────────────
app.post("/auth/forgot-password", (req, res) => {
  const { email } = req.body;
  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);

  if (!user) {
    return res.json({
      message: "If this email is registered, a reset token has been generated.",
      reset_token: "",
    });
  }

  const token = createResetToken(user.id);
  res.json({
    message: "Password reset token generated. Use it within 1 hour.",
    reset_token: token,
  });
});

// ── POST /auth/reset-password ──────────────────────────────────────────────────
app.post("/auth/reset-password", (req, res) => {
  const { token, new_password } = req.body;
  if (!token || !new_password) {
    return res.status(400).json({ detail: "token and new_password are required" });
  }

  const record = verifyResetToken(token);
  if (!record) {
    return res.status(400).json({ detail: "Invalid or expired reset token" });
  }

  const hashed = hashPassword(new_password);
  db.prepare("UPDATE users SET hashed_password = ? WHERE id = ?").run(hashed, record.user_id);
  db.prepare("UPDATE password_reset_tokens SET used = 1 WHERE id = ?").run(record.id);

  res.json({ message: "Password has been reset successfully. Please login with your new password." });
});

// ═══════════════════════════════════════════════════════════════════════════════
//  AI / CHAT  — health, chat (stream), image
// ═══════════════════════════════════════════════════════════════════════════════

// ── GET /api/health ────────────────────────────────────────────────────────────
app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    configured: !!OPENROUTER_API_KEY,
    model: OPENROUTER_MODEL,
    imageModel: OPENROUTER_IMAGE_MODEL,
  });
});

// ── POST /api/chat ─────────────────────────────────────────────────────────────
app.post("/api/chat", async (req, res) => {
  if (!OPENROUTER_API_KEY) {
    return res.status(500).json({ detail: "Missing OPENROUTER_API_KEY in backend .env" });
  }

  const { messages = [], modelId, stream } = req.body;
  const model = modelId || OPENROUTER_MODEL;

  const payload = {
    model,
    max_tokens: 1500,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      ...messages,
    ],
  };

  const headers = {
    Authorization: `Bearer ${OPENROUTER_API_KEY}`,
    "Content-Type": "application/json",
  };

  if (stream) {
    payload.stream = true;

    try {
      const upstream = await fetch(`${OPENROUTER_BASE}/chat/completions`, {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });

      res.setHeader("Content-Type", "text/event-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");

      // Pipe the upstream SSE stream directly to the client
      const reader = upstream.body.getReader();
      const pump = async () => {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          res.write(value);
        }
        res.end();
      };
      pump().catch(() => res.end());
    } catch (err) {
      res.status(502).json({ detail: `OpenRouter request failed: ${err.message}` });
    }
    return;
  }

  // Non-streaming
  try {
    const upstream = await fetch(`${OPENROUTER_BASE}/chat/completions`, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });
    const data = await upstream.json();
    if (!upstream.ok) {
      return res
        .status(upstream.status)
        .json({ detail: data?.error?.message || "OpenRouter request failed" });
    }
    res.json({ reply: data.choices[0].message.content });
  } catch (err) {
    res.status(502).json({ detail: `OpenRouter request failed: ${err.message}` });
  }
});

// ── POST /api/image ────────────────────────────────────────────────────────────
app.post("/api/image", async (req, res) => {
  if (!OPENROUTER_API_KEY) {
    return res.status(500).json({ detail: "Missing OPENROUTER_API_KEY in backend .env" });
  }

  const prompt = (req.body.prompt || "").trim();
  if (!prompt) {
    return res.status(400).json({ detail: "A non-empty prompt is required." });
  }

  try {
    const upstream = await fetch(`${OPENROUTER_BASE}/images/generations`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: OPENROUTER_IMAGE_MODEL,
        prompt,
        size: "1024x1024",
      }),
    });

    const data = await upstream.json();
    if (!upstream.ok) {
      return res
        .status(upstream.status)
        .json({ detail: data?.error?.message || "Image generation failed" });
    }

    const image = (data.data || [{}])[0];
    res.json({
      imageUrl: image.url,
      b64Json: image.b64_json,
      revisedPrompt: image.revised_prompt || prompt,
    });
  } catch (err) {
    res.status(502).json({ detail: `Image generation failed: ${err.message}` });
  }
});

// ═══════════════════════════════════════════════════════════════════════════════
//  AI PROVIDERS — per-model sessions & ask
// ═══════════════════════════════════════════════════════════════════════════════

function getProvider(providerSlug) {
  if (!AI_PROVIDERS[providerSlug]) {
    return null;
  }
  return AI_PROVIDERS[providerSlug];
}

// ── GET /ai/providers ──────────────────────────────────────────────────────────
app.get("/ai/providers", (_req, res) => {
  const list = Object.entries(AI_PROVIDERS).map(([slug, info]) => ({
    slug,
    ...info,
  }));
  res.json(list);
});

// ── POST /ai/:provider/sessions ───────────────────────────────────────────────
app.post("/ai/:provider/sessions", authMiddleware, (req, res) => {
  const cfg = getProvider(req.params.provider);
  if (!cfg) {
    return res.status(404).json({
      detail: `Unknown AI provider '${req.params.provider}'. Available: ${Object.keys(AI_PROVIDERS).join(", ")}`,
    });
  }

  const title = req.body.title || "New Chat";
  const result = db
    .prepare(
      "INSERT INTO chat_sessions (user_id, title, ai_provider) VALUES (?, ?, ?)"
    )
    .run(req.user.id, title, req.params.provider);

  const session = db.prepare("SELECT * FROM chat_sessions WHERE id = ?").get(result.lastInsertRowid);
  res.status(201).json(session);
});

// ── GET /ai/:provider/sessions ────────────────────────────────────────────────
app.get("/ai/:provider/sessions", authMiddleware, (req, res) => {
  const cfg = getProvider(req.params.provider);
  if (!cfg) {
    return res.status(404).json({
      detail: `Unknown AI provider '${req.params.provider}'.`,
    });
  }

  const sessions = db
    .prepare(
      `SELECT * FROM chat_sessions
       WHERE user_id = ? AND ai_provider = ?
       ORDER BY updated_at DESC`
    )
    .all(req.user.id, req.params.provider);

  res.json(sessions);
});

// ── GET /ai/:provider/sessions/:sessionId ─────────────────────────────────────
app.get("/ai/:provider/sessions/:sessionId", authMiddleware, (req, res) => {
  const cfg = getProvider(req.params.provider);
  if (!cfg) {
    return res.status(404).json({ detail: `Unknown AI provider '${req.params.provider}'.` });
  }

  const session = db
    .prepare(
      "SELECT * FROM chat_sessions WHERE id = ? AND user_id = ? AND ai_provider = ?"
    )
    .get(req.params.sessionId, req.user.id, req.params.provider);

  if (!session) {
    return res.status(404).json({ detail: "Session not found" });
  }

  const messages = db
    .prepare("SELECT * FROM chat_messages WHERE session_id = ? ORDER BY created_at ASC")
    .all(session.id);

  res.json({ ...session, messages });
});

// ── PATCH /ai/:provider/sessions/:sessionId ───────────────────────────────────
app.patch("/ai/:provider/sessions/:sessionId", authMiddleware, (req, res) => {
  const cfg = getProvider(req.params.provider);
  if (!cfg) {
    return res.status(404).json({ detail: `Unknown AI provider '${req.params.provider}'.` });
  }

  const session = db
    .prepare(
      "SELECT * FROM chat_sessions WHERE id = ? AND user_id = ? AND ai_provider = ?"
    )
    .get(req.params.sessionId, req.user.id, req.params.provider);

  if (!session) {
    return res.status(404).json({ detail: "Session not found" });
  }

  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ detail: "title is required" });
  }

  db.prepare("UPDATE chat_sessions SET title = ?, updated_at = datetime('now') WHERE id = ?").run(
    title,
    session.id
  );

  const updated = db.prepare("SELECT * FROM chat_sessions WHERE id = ?").get(session.id);
  res.json(updated);
});

// ── DELETE /ai/:provider/sessions/:sessionId ──────────────────────────────────
app.delete("/ai/:provider/sessions/:sessionId", authMiddleware, (req, res) => {
  const cfg = getProvider(req.params.provider);
  if (!cfg) {
    return res.status(404).json({ detail: `Unknown AI provider '${req.params.provider}'.` });
  }

  const session = db
    .prepare(
      "SELECT * FROM chat_sessions WHERE id = ? AND user_id = ? AND ai_provider = ?"
    )
    .get(req.params.sessionId, req.user.id, req.params.provider);

  if (!session) {
    return res.status(404).json({ detail: "Session not found" });
  }

  db.prepare("DELETE FROM chat_messages WHERE session_id = ?").run(session.id);
  db.prepare("DELETE FROM chat_sessions WHERE id = ?").run(session.id);
  res.status(204).end();
});

// ── POST /ai/:provider/ask ────────────────────────────────────────────────────
app.post("/ai/:provider/ask", authMiddleware, async (req, res) => {
  if (!OPENROUTER_API_KEY) {
    return res.status(500).json({ detail: "Missing OPENROUTER_API_KEY in backend .env" });
  }

  const providerSlug = req.params.provider;
  const cfg = getProvider(providerSlug);
  if (!cfg) {
    return res.status(404).json({
      detail: `Unknown AI provider '${providerSlug}'. Available: ${Object.keys(AI_PROVIDERS).join(", ")}`,
    });
  }

  const { session_id, question } = req.body;
  if (!session_id || !question) {
    return res.status(400).json({ detail: "session_id and question are required" });
  }

  // Verify session ownership
  const session = db
    .prepare(
      "SELECT * FROM chat_sessions WHERE id = ? AND user_id = ? AND ai_provider = ?"
    )
    .get(session_id, req.user.id, providerSlug);

  if (!session) {
    return res.status(404).json({
      detail: `Session not found for provider '${providerSlug}'. Create one first via POST /ai/${providerSlug}/sessions`,
    });
  }

  // Save user message
  const userMsgResult = db
    .prepare("INSERT INTO chat_messages (session_id, role, content) VALUES (?, 'user', ?)")
    .run(session.id, question);
  const userMsg = db.prepare("SELECT * FROM chat_messages WHERE id = ?").get(userMsgResult.lastInsertRowid);

  // Build conversation context (last 20 turns)
  const history = db
    .prepare(
      "SELECT * FROM chat_messages WHERE session_id = ? ORDER BY created_at ASC"
    )
    .all(session.id);

  const last20 = history.slice(-20);
  const messagesPayload = [
    { role: "system", content: SYSTEM_PROMPT },
    ...last20.map((m) => ({ role: m.role, content: m.content })),
  ];

  // Call OpenRouter
  try {
    const upstream = await fetch(`${OPENROUTER_BASE}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: cfg.model_id,
        max_tokens: 1500,
        messages: messagesPayload,
      }),
    });

    const data = await upstream.json();
    if (!upstream.ok) {
      return res
        .status(upstream.status)
        .json({ detail: data?.error?.message || "OpenRouter request failed" });
    }

    const aiReply = data.choices[0].message.content;

    // Save assistant message
    const assistantResult = db
      .prepare("INSERT INTO chat_messages (session_id, role, content) VALUES (?, 'assistant', ?)")
      .run(session.id, aiReply);
    const assistantMsg = db
      .prepare("SELECT * FROM chat_messages WHERE id = ?")
      .get(assistantResult.lastInsertRowid);

    // Update session timestamp & auto-title on first question
    db.prepare("UPDATE chat_sessions SET updated_at = datetime('now') WHERE id = ?").run(session.id);

    if (session.title === "New Chat" && history.length === 1) {
      const autoTitle = question.length > 60 ? question.slice(0, 60) + "..." : question;
      db.prepare("UPDATE chat_sessions SET title = ? WHERE id = ?").run(autoTitle, session.id);
    }

    res.json({
      provider: providerSlug,
      session_id: session.id,
      user_message: userMsg,
      assistant_message: assistantMsg,
    });
  } catch (err) {
    res.status(502).json({ detail: `OpenRouter request failed: ${err.message}` });
  }
});

// ═══════════════════════════════════════════════════════════════════════════════
//  START SERVER
// ═══════════════════════════════════════════════════════════════════════════════

app.listen(PORT, () => {
  console.log(`Softleo AI API running on http://localhost:${PORT}`);
});
