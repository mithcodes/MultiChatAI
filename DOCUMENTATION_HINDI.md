# 🤖 Softleo AI — Pura Project Samajhiye (Hindi Documentation)

---

## 📁 Project Ka Structure

```
openAi/
├── package.json              ← Root scripts (dono ko ek saath chalane ke liye)
├── .gitignore                ← Git mein kya ignore karna hai
├── GOOGLE_OAUTH_SETUP.md     ← Google Login setup guide
│
├── client/                   ← 🖥️  FRONTEND (React + Vite + Tailwind)
│   ├── .env                  ← Frontend environment variables
│   ├── package.json          ← Frontend dependencies
│   ├── index.html            ← HTML entry + Google Sign-In script
│   ├── vite.config.js        ← Vite dev server config
│   ├── tailwind.config.js    ← Tailwind CSS config
│   ├── postcss.config.js     ← PostCSS config
│   └── src/
│       ├── main.jsx          ← React entry point
│       ├── App.jsx           ← 🧠 Pura app ka dimaag (960+ lines)
│       ├── index.css         ← Dark/Light theme + Tailwind styles
│       ├── config/api.js     ← Backend API URLs
│       ├── data/chat.js      ← Quick prompts + helper functions
│       ├── utils/errorTracker.js ← Error tracking system
│       └── components/
│           ├── auth/AuthPage.jsx           ← Login / Signup page
│           ├── chat/ChatArea.jsx           ← Chat messages dikhata hai
│           ├── chat/ChatInput.jsx          ← Text input + voice + image toggle
│           ├── chat/MessageBubble.jsx      ← Ek message ka bubble
│           ├── chat/PromptGrid.jsx         ← Starter prompts (4 cards)
│           ├── chat/TypingLoader.jsx       ← "AI soch raha hai" animation
│           ├── layout/Header.jsx           ← Top bar + mode switcher
│           ├── layout/LandingPage.jsx      ← Marketing/landing page
│           ├── layout/Sidebar.jsx          ← Desktop sidebar
│           ├── layout/MobileSidebar.jsx    ← Mobile sidebar
│           ├── layout/SidebarContent.jsx   ← Sidebar ka content
│           ├── ui/ErrorBoundary.jsx        ← React crash handler
│           ├── ui/ErrorTrackerPanel.jsx    ← Error dikhane ka panel
│           ├── ui/Icons.jsx               ← SVG icons collection
│           └── ui/UpgradePlanModal.jsx     ← Plan upgrade popup
│
└── server/                   ← ⚙️  BACKEND (Node.js + Express + SQLite)
    ├── .env                  ← Backend secrets (API key, JWT secret)
    ├── .env.example          ← Example env file
    ├── package.json          ← Backend dependencies
    ├── index.js              ← 🧠 Pura server (670+ lines, saare routes)
    ├── auth.js               ← JWT, password hashing, auth middleware
    ├── db.js                 ← SQLite database setup
    └── providers.js          ← AI models ki list
```

---

## 🚀 Project Kaise Chalaye?

### 1. Pehle Dependencies Install Karo
```bash
# Root folder se:
npm run install:all

# Ya manually:
cd client && npm install
cd ../server && npm install
```

### 2. Environment Variables Set Karo

**`server/.env`** mein ye daalo:
```env
SECRET_KEY=koi-bhi-secret-key-daal-do
OPENROUTER_API_KEY=sk-or-v1-tumhara-openrouter-api-key
OPENROUTER_MODEL=openrouter/auto
OPENROUTER_IMAGE_MODEL=openai/dall-e-3
PORT=8000
```

**`client/.env`** mein ye daalo:
```env
VITE_API_URL=http://localhost:8000
VITE_API_BASE_URL=http://localhost:8000
VITE_GOOGLE_CLIENT_ID=tumhara-google-client-id.apps.googleusercontent.com
```

### 3. Backend Chalao
```bash
cd server
npm run dev       # ya: node index.js
# Output: "Softleo AI API running on http://localhost:8000"
```

### 4. Frontend Chalao
```bash
cd client
npm run dev
# Output: http://localhost:5173
```

---

## 🔄 App Kaise Kaam Karta Hai (End-to-End Flow)

### Step 1: User Aata Hai Website Pe
```
User → http://localhost:5173
     → LandingPage dikhta hai (marketing page)
     → "Get Started" button click
     → AuthPage dikhta hai (login/signup form)
```

### Step 2: Signup / Login
```
📝 Signup Flow:
User → Full name, Email, Password bharta hai
     → POST /auth/signup → Server pe jaata hai
     → Server: email check karta hai (duplicate to nahi?)
     → Password hash karta hai (bcryptjs se)
     → Username auto-generate: email ka "@" se pehle wala part
     → Database mein user save karta hai
     → JWT token banata hai (30 min expiry)
     → Token + User info frontend ko bhejta hai
     → Frontend: localStorage mein save karta hai ("aifiesta_user")
     → ChatApp dikhai deta hai ✅

🔑 Login Flow:
User → Email, Password bharta hai
     → POST /auth/signin → Server pe jaata hai
     → Server: email se user dhundhta hai
     → Password verify karta hai (bcrypt compare)
     → JWT token banata hai
     → Token + User info frontend ko bhejta hai
     → localStorage mein save → ChatApp dikhta hai ✅

🔴 Google Login:
User → "Continue with Google" button click
     → Google ka popup aata hai
     → User apna Google account choose karta hai
     → Google → credential token deta hai
     → POST /auth/google → Server pe jaata hai
     → Server: Google ki library se token verify karta hai
     → Agar user nahi hai → naya account bana deta hai
     → JWT token bhejta hai
     → Login ho gaya ✅
```

### Step 3: Chat Karna (Single Mode)

```
User message likhta hai → Send button click

Frontend:
  1. User message ko conversations array mein add karo
  2. Ek khali assistant message banao (placeholder)
  3. POST /api/chat bhejo:
     {
       messages: [pehle ke messages...],
       stream: true        ← SSE streaming on
     }

Server (index.js):
  1. System prompt add karo (Hindi/English/Hinglish support)
  2. OpenRouter API ko forward karo:
     POST https://openrouter.ai/api/v1/chat/completions
     {
       model: "openai/gpt-4o-mini",
       max_tokens: 1500,
       stream: true,
       messages: [system + user messages]
     }
  3. OpenRouter se SSE stream aata hai
  4. Server directly pipe karta hai client ko (no buffering)

Frontend (wapas):
  1. Response body ko ReadableStream se read karo
  2. Har chunk mein "data: {json}" milta hai
  3. json.choices[0].delta.content → ye hai naya text piece
  4. Assistant message mein append karo
  5. UI update hota hai → text character-by-character dikhta hai
  6. "data: [DONE]" aaye → stream khatam ✅

💡 Isse ChatGPT jaisa feel aata hai — text dheere dheere type hota dikhta hai!
```

### Step 4: Multi-Chat Mode

```
User Header se "Multi Chat" mode select karta hai

Frontend:
  1. User message add karo (mode: 'multi')
  2. Saare enabled models ki list lo
  3. HAR model ke liye PARALLEL mein request bhejo:
     - ChatGPT  → POST /api/chat { modelId: "openai/gpt-4o-mini", stream: true }
     - Gemini   → POST /api/chat { modelId: "google/gemini-2.5-flash-lite", stream: true }
     - DeepSeek → POST /api/chat { modelId: "deepseek/deepseek-chat-v3-0324", stream: true }
     - ... baaki models bhi

  4. Har model ka apna column hota hai screen pe
  5. Har model independently stream karta hai
  6. Agar ek model fail ho jaaye → baaki pe koi asar nahi
     (Promise.allSettled use hota hai)

UI mein aisa dikhta hai:
┌──────────────┬──────────────┬──────────────┐
│   ChatGPT    │    Gemini    │   DeepSeek   │
├──────────────┼──────────────┼──────────────┤
│ Answer aa    │ Answer aa    │ Answer aa    │
│ raha hai...  │ raha hai...  │ raha hai...  │
└──────────────┴──────────────┴──────────────┘
```

### Step 5: Image Generation

```
User "Image Studio" mode on karta hai (camera icon)

Frontend:
  1. User prompt likhta hai (e.g., "a cat in space")
  2. POST /api/image { prompt: "a cat in space" }

Server:
  1. OpenRouter ke image API ko bhejta hai:
     POST https://openrouter.ai/api/v1/images/generations
     {
       model: "openai/dall-e-3",
       prompt: "a cat in space",
       size: "1024x1024"
     }
  2. Image URL ya base64 data milta hai

Frontend:
  1. Assistant message mein imageUrl save karo
  2. MessageBubble mein <img> tag se image dikhao ✅
```

---

## 🗄️ Database (SQLite) — Kya Store Hota Hai

Server `users.db` file mein SQLite database rakhta hai. 5 tables hain:

### 1. `users` — User Accounts
| Column | Kya hai |
|--------|---------|
| id | User ka unique number |
| full_name | Pura naam |
| email | Email (unique) |
| username | Auto-generated username |
| hashed_password | Encrypted password (bcrypt) |
| is_active | Active hai ya nahi |
| created_at | Kab bana |

### 2. `blacklisted_tokens` — Logout Tokens
Jab user logout karta hai, uska JWT token yahan save hota hai. Agle baar agar koi us token se request kare → reject!

### 3. `password_reset_tokens` — Password Reset
Forgot password pe token banta hai (1 ghante ki expiry). Use hone ke baad `used = 1` ho jaata hai.

### 4. `chat_sessions` — Chat Sessions (per AI Provider)
Server-side chat history store karne ke liye. Har session ka ek AI provider hota hai.

### 5. `chat_messages` — Chat Messages
Session ke andar ke messages (user + assistant dono).

> **Note:** Abhi frontend localStorage use karta hai chat history ke liye. Server-side sessions (`/ai/:provider/sessions`) API exist karta hai lekin frontend abhi use nahi karta.

---

## 🔐 Authentication System Kaise Kaam Karta Hai

```
┌─────────────┐     POST /auth/signup      ┌─────────────┐
│   Frontend   │ ────────────────────────→  │   Server     │
│              │                            │              │
│              │  ← { access_token, user }  │  bcrypt se   │
│              │                            │  password     │
│  localStorage│                            │  hash karo    │
│  mein token  │                            │              │
│  save karo   │                            │  JWT token    │
│              │                            │  banao (30m)  │
└─────────────┘                            └─────────────┘

Protected Route Call:
┌─────────────┐  Authorization: Bearer <token>  ┌─────────────┐
│   Frontend   │ ─────────────────────────────→  │   Server     │
│              │                                 │              │
│              │                                 │  1. Token     │
│              │                                 │     blacklist │
│              │                                 │     check     │
│              │                                 │  2. JWT verify│
│              │                                 │  3. User find │
│              │  ← { user data }                │     by        │
│              │                                 │     username  │
└─────────────┘                                 └─────────────┘
```

**JWT Token mein kya hota hai:**
```json
{
  "sub": "username",     // kis user ka hai
  "iat": 1234567890,     // kab bana
  "exp": 1234569690      // kab expire hoga (30 min)
}
```

---

## 🤖 AI Models — Kaunse Models Support Hain

Saare models **OpenRouter** ke through jaate hain. Ek hi API key se saare models kaam karte hain!

### Frontend mein 11 Models (Multi-Chat ke liye):
| # | Naam | Model ID |
|---|------|----------|
| 1 | ChatGPT | openai/gpt-4o-mini |
| 2 | Gemini | google/gemini-2.5-flash-lite |
| 3 | DeepSeek | deepseek/deepseek-chat-v3-0324 |
| 4 | Perplexity | perplexity/sonar |
| 5 | Anthropic | anthropic/claude-haiku-4-5 |
| 6 | xAI (Grok) | x-ai/grok-3-mini |
| 7 | ByteDance | microsoft/phi-4 |
| 8 | Moonshot | moonshotai/kimi-k2 |
| 9 | Mistral | mistralai/mistral-7b-instruct-v0.3 |
| 10 | Qwen | qwen/qwen-2.5-7b-instruct |
| 11 | Meta (Llama) | meta-llama/llama-4-scout |

### Server mein 10 Providers (Session API ke liye):
| Slug | Model ID |
|------|----------|
| gpt4o-mini | openai/gpt-4o-mini |
| gemini-25-lite | google/gemini-2.5-flash-preview |
| deepseek-chat | deepseek/deepseek-chat |
| perplexity-sonar | perplexity/sonar |
| claude-haiku-45 | anthropic/claude-haiku-4-5 |
| grok-3-mini | x-ai/grok-3-mini |
| seed-20-mini | bytedance/seed-2.0-mini |
| kimi-k2 | moonshotai/kimi-k2 |
| mistral-7b | mistralai/mistral-7b-instruct |
| qwen-25-7b | qwen/qwen-2.5-7b-instruct |

---

## 🌐 API Endpoints — Puri List

### Auth Endpoints (Login/Signup)
| Method | Route | Kya karta hai | Auth? |
|--------|-------|---------------|-------|
| POST | `/auth/signup` | Naya account banao | ❌ |
| POST | `/auth/signin` | Login karo | ❌ |
| POST | `/auth/google` | Google se login | ❌ |
| POST | `/auth/signout` | Logout (token blacklist) | ✅ |
| GET | `/auth/me` | Apni profile dekho | ✅ |
| POST | `/auth/forgot-password` | Reset token lo | ❌ |
| POST | `/auth/reset-password` | Password change karo | ❌ |

### Chat/AI Endpoints
| Method | Route | Kya karta hai | Auth? |
|--------|-------|---------------|-------|
| GET | `/api/health` | Server thik hai ya nahi | ❌ |
| POST | `/api/chat` | AI se baat karo (streaming) | ❌ |
| POST | `/api/image` | Image banwao | ❌ |

### AI Provider Session Endpoints
| Method | Route | Kya karta hai | Auth? |
|--------|-------|---------------|-------|
| GET | `/ai/providers` | Supported models ki list | ❌ |
| POST | `/ai/:provider/sessions` | Naya session banao | ✅ |
| GET | `/ai/:provider/sessions` | Apne sessions dekho | ✅ |
| GET | `/ai/:provider/sessions/:id` | Ek session + messages | ✅ |
| PATCH | `/ai/:provider/sessions/:id` | Session rename karo | ✅ |
| DELETE | `/ai/:provider/sessions/:id` | Session delete karo | ✅ |
| POST | `/ai/:provider/ask` | AI se sawaal pucho (session mein) | ✅ |

---

## 🎨 Frontend Features

### Theme System (Dark/Light)
- Sidebar mein toggle button hai
- `localStorage['chatgpt-clone-theme']` mein save hota hai
- CSS variables change hoti hain (`--bg-base`, `--primary`, etc.)

### Chat Search (Ctrl+K)
- Conversations ke andar search karo
- Title, user messages, assistant messages — sab mein search hota hai
- Recent searches save hoti hain

### Voice Input/Output
- **Mic button** → Web Speech API se bolke type karo
- **Speaker** → AI ka jawab sunno (Text-to-Speech)

### Sidebar
- Conversations grouped by: Aaj / Kal / Pichhle 7 Din / Pichhle 30 Din / Purane
- Rename / Delete conversations
- Message counter (kitne free messages bache)
- User profile + Logout

### Chat History
- LocalStorage mein save hoti hai (`chatgpt-clone-conversations`)
- Har conversation mein: title, messages, mode (single/multi), timestamps
- Page refresh pe bhi data rehta hai

---

## 📊 Data Flow Diagram

```
┌──────────────────────────────────────────────────────────────┐
│                        FRONTEND (React)                       │
│                                                               │
│  LandingPage → AuthPage → ChatApp                            │
│                              │                                │
│                    ┌─────────┼─────────┐                     │
│                    │         │         │                      │
│               Single Chat  Multi Chat  Image Gen             │
│                    │         │         │                      │
│                    └─────────┼─────────┘                     │
│                              │                                │
│                         fetch() / SSE                         │
└──────────────────────────────┼───────────────────────────────┘
                               │
                               ▼
┌──────────────────────────────────────────────────────────────┐
│                    BACKEND (Node.js + Express)                 │
│                                                               │
│   /auth/*  ──→  auth.js (JWT + bcrypt + middleware)           │
│                    │                                          │
│                    ▼                                          │
│               SQLite DB (users, tokens, sessions)             │
│                                                               │
│   /api/chat ──→  OpenRouter API (streaming pipe)              │
│   /api/image ──→ OpenRouter API (image generation)            │
│                                                               │
└──────────────────────────────┼───────────────────────────────┘
                               │
                               ▼
┌──────────────────────────────────────────────────────────────┐
│                    OpenRouter API                              │
│           https://openrouter.ai/api/v1                        │
│                                                               │
│   Ek API key se saare AI models access karo:                  │
│   GPT-4o, Gemini, DeepSeek, Claude, Grok, Mistral, etc.      │
│                                                               │
└──────────────────────────────────────────────────────────────┘
```

---

## ⚡ Technology Stack

| Layer | Technology | Kaam |
|-------|-----------|------|
| Frontend | React 18 | UI components |
| Build Tool | Vite 5 | Fast dev server + build |
| CSS | Tailwind CSS 3 | Styling |
| Backend | Node.js + Express | API server |
| Database | SQLite (better-sqlite3) | User data + sessions |
| Auth | JWT (jsonwebtoken) | Token-based authentication |
| Password | bcryptjs | Secure password hashing |
| AI Gateway | OpenRouter | Saare AI models ek jagah |
| Google Auth | google-auth-library | Google sign-in verification |

---

## 🧪 Kaise Test Kare?

### Health Check
```bash
curl http://localhost:8000/api/health
# → { "ok": true, "configured": true, "model": "openrouter/auto" }
```

### Signup Test
```bash
curl -X POST http://localhost:8000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"full_name":"Test","email":"test@test.com","password":"123456","confirm_password":"123456"}'
# → { "access_token": "...", "user": { ... } }
```

### Chat Test
```bash
curl -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"messages":[{"role":"user","content":"Hello"}],"stream":false}'
# → { "reply": "..." }
```

---

## 📝 Important Notes

1. **OpenRouter API Key zaroori hai** — bina iske chat/image kaam nahi karega
2. **Chat history sirf browser mein save hoti hai** (localStorage) — server pe nahi
3. **Chat/Image endpoints pe koi auth nahi hai** — `/api/chat` aur `/api/image` public hain
4. **Google OAuth ke liye** Google Cloud Console se Client ID banana padega
5. **Server ka port 8000 hai** — frontend `.env` mein same port hona chahiye
6. **Saare AI models OpenRouter se jaate hain** — ek hi API key chahiye
