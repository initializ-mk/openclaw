import { describe, expect, it } from "vitest";
import { validateConfigObject } from "./validation.js";

describe("web search secretref support", () => {
  it("accepts tools.web.search.apiKey as a SecretRef object", () => {
    const config = {
      tools: {
        web: {
          search: {
            apiKey: {
              source: "env",
              provider: "default",
              id: "BRAVE_API_KEY",
            },
          },
        },
      },
    };

    expect(() => validateConfigObject(config)).not.toThrow();
  });
});
