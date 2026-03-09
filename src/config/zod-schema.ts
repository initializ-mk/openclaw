import { z } from "zod";
import { SecretInputSchema } from "./zod-schema.core.js";

const PerplexityWebSearchSchema = z
  .object({
    apiKey: SecretInputSchema.optional(),
  })
  .strict();

const GrokWebSearchSchema = z
  .object({
    apiKey: SecretInputSchema.optional(),
    model: z.string().optional(),
    inlineCitations: z.boolean().optional(),
  })
  .strict();

const GeminiWebSearchSchema = z
  .object({
    apiKey: SecretInputSchema.optional(),
    model: z.string().optional(),
  })
  .strict();

const KimiWebSearchSchema = z
  .object({
    apiKey: SecretInputSchema.optional(),
    baseUrl: z.string().optional(),
    model: z.string().optional(),
  })
  .strict();

export const OpenClawSchema = z.object({
  tools: z
    .object({
      web: z
        .object({
          search: z
            .object({
              enabled: z.boolean().optional(),
              provider: z.enum(["brave", "perplexity", "grok", "gemini", "kimi"]).optional(),
              apiKey: SecretInputSchema.optional(),
              maxResults: z.number().int().positive().optional(),
              perplexity: PerplexityWebSearchSchema.optional(),
              grok: GrokWebSearchSchema.optional(),
              gemini: GeminiWebSearchSchema.optional(),
              kimi: KimiWebSearchSchema.optional(),
            })
            .optional(),
        })
        .optional(),
    })
    .optional(),
});
