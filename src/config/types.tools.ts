import type { SecretInput } from "./types.secrets.js";

export type WebSearchProvider = "brave" | "perplexity" | "grok" | "gemini" | "kimi";

export type PerplexityWebSearchConfig = {
  apiKey?: SecretInput;
};

export type GrokWebSearchConfig = {
  apiKey?: SecretInput;
  model?: string;
  inlineCitations?: boolean;
};

export type GeminiWebSearchConfig = {
  apiKey?: SecretInput;
  model?: string;
};

export type KimiWebSearchConfig = {
  apiKey?: SecretInput;
  baseUrl?: string;
  model?: string;
};

export type WebSearchConfig = {
  enabled?: boolean;
  provider?: WebSearchProvider;
  apiKey?: SecretInput;
  maxResults?: number;
  perplexity?: PerplexityWebSearchConfig;
  grok?: GrokWebSearchConfig;
  gemini?: GeminiWebSearchConfig;
  kimi?: KimiWebSearchConfig;
};

export type WebToolConfig = {
  search?: WebSearchConfig;
};
