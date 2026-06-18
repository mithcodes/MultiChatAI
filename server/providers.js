// ── AI Provider registry ───────────────────────────────────────────────────────

export const AI_PROVIDERS = {
  "gpt4o-mini": {
    name: "GPT-4o Mini",
    model_id: "openai/gpt-4o-mini",
    description: "OpenAI GPT-4o Mini — fast and cost-efficient",
  },
  "gemini-25-lite": {
    name: "Gemini 2.5 Lite",
    model_id: "google/gemini-2.5-flash-preview",
    description: "Google Gemini 2.5 Lite — multimodal reasoning",
  },
  "deepseek-chat": {
    name: "DeepSeek Chat",
    model_id: "deepseek/deepseek-chat",
    description: "DeepSeek Chat — powerful open-source model",
  },
  "perplexity-sonar": {
    name: "Perplexity Sonar",
    model_id: "perplexity/sonar",
    description: "Perplexity Sonar — real-time web-connected AI",
  },
  "claude-haiku-45": {
    name: "Claude Haiku 4.5",
    model_id: "anthropic/claude-haiku-4-5",
    description: "Anthropic Claude Haiku 4.5 — fast and affordable",
  },
  "grok-3-mini": {
    name: "Grok 3 Mini",
    model_id: "x-ai/grok-3-mini",
    description: "xAI Grok 3 Mini — reasoning model",
  },
  "seed-20-mini": {
    name: "Seed 2.0 Mini",
    model_id: "bytedance/seed-2.0-mini",
    description: "ByteDance Seed 2.0 Mini — efficient Chinese-English model",
  },
  "kimi-k2": {
    name: "Kimi-K2",
    model_id: "moonshotai/kimi-k2",
    description: "Moonshot AI Kimi-K2 — long-context reasoning",
  },
  "mistral-7b": {
    name: "Mistral 7B",
    model_id: "mistralai/mistral-7b-instruct",
    description: "Mistral 7B Instruct — efficient open-source model",
  },
  "qwen-25-7b": {
    name: "Qwen 2.5 7B",
    model_id: "qwen/qwen-2.5-7b-instruct",
    description: "Alibaba Qwen 2.5 7B Instruct — multilingual model",
  },
};

export const SYSTEM_PROMPT =
  "You are a highly knowledgeable and helpful assistant. " +
  "Answer questions directly, clearly, and in detail. " +
  "Support Hindi, Hinglish, and English questions equally well. " +
  "Never refuse to answer factual questions.";

export const OPENROUTER_BASE = "https://openrouter.ai/api/v1";
