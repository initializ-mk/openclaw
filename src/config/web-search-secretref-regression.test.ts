import { describe, expect, it } from "vitest";
import { validateConfigObject } from "./config.js";

const secretRef = {
  source: "env",
  provider: "default",
  id: "BRAVE_API_KEY",
} as const;

describe("web search SecretRef regression", () => {
  it("accepts tools.web.search.apiKey as a SecretRef", () => {
    const res = validateConfigObject({
      tools: {
        web: {
          search: {
            apiKey: secretRef,
          },
        },
      },
    });

    expect(res.ok).toBe(true);
  });

  it("accepts provider-specific web search apiKey SecretRefs", () => {
    const res = validateConfigObject({
      tools: {
        web: {
          search: {
            provider: "perplexity",
            perplexity: {
              apiKey: secretRef,
            },
            grok: {
              apiKey: secretRef,
            },
            gemini: {
              apiKey: secretRef,
            },
            kimi: {
              apiKey: secretRef,
            },
          },
        },
      },
    });

    expect(res.ok).toBe(true);
  });
});
