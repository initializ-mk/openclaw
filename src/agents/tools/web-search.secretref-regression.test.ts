import { describe, expect, it, vi } from "vitest";

vi.mock("../../config/config.js", () => ({
  loadConfig: vi.fn(() => ({
    tools: {
      web: {
        search: {
          provider: "brave",
          apiKey: {
            source: "env",
            provider: "tests",
            id: "BRAVE_API_KEY_FROM_SECRET_REF",
          },
        },
      },
    },
  })),
}));

import { loadConfig } from "../../config/config.js";
import { createWebSearchTool } from "./web-tools.js";

describe("web_search SecretRef regression", () => {
  it("accepts SecretRef objects for tools.web.search.apiKey during tool creation", () => {
    expect(() => createWebSearchTool({ config: loadConfig(), sandboxed: true })).not.toThrow();
  });
});
