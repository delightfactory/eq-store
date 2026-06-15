import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import type { MockInstance } from "vitest";
import { logger, redactSensitive } from "./logger.server";

describe("Logger & Redaction", () => {
  let logSpy: MockInstance;
  let errorSpy: MockInstance;

  beforeEach(() => {
    logSpy = vi.spyOn(console, "log").mockImplementation(() => {}) as unknown as MockInstance;
    vi.spyOn(console, "warn").mockImplementation(() => {});
    errorSpy = vi.spyOn(console, "error").mockImplementation(() => {}) as unknown as MockInstance;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("redactSensitive", () => {
    it("redacts sensitive fields from objects recursively", () => {
      const input = {
        username: "test_user",
        password: "my-secret-password-123",
        nested: {
          token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9",
          normalField: "public_value",
        },
        cookieValue: "session=abc",
        authHeader: "Bearer abc-def-123",
        numericPassword: 12345,
        secretConfig: {
          key: "sub-key-value",
        },
      };

      const result = redactSensitive(input) as Record<string, unknown>;
      const nestedResult = result.nested as Record<string, unknown>;

      expect(result.username).toBe("test_user");
      expect(result.password).toBe("[REDACTED]");
      expect(nestedResult.token).toBe("[REDACTED]");
      expect(nestedResult.normalField).toBe("public_value");
      expect(result.cookieValue).toBe("[REDACTED]");
      expect(result.authHeader).toBe("[REDACTED]");
      expect(result.numericPassword).toBe("[REDACTED]");
      expect(result.secretConfig).toBe("[REDACTED]");
    });

    it("redacts sensitive strings using pattern matching", () => {
      expect(redactSensitive("Bearer abc-123")).toBe("Bearer [REDACTED]");
      expect(redactSensitive("key=some-value")).toBe("key=[REDACTED]");
      expect(redactSensitive("secret=mySecret")).toBe("secret=[REDACTED]");
      expect(redactSensitive("password=superSecret")).toBe("password=[REDACTED]");
      expect(redactSensitive("cookie=session-id-token")).toBe("cookie=[REDACTED]");
      expect(redactSensitive("authorization=some-auth-header-val")).toBe("authorization=[REDACTED]");
      expect(redactSensitive("apikey=private-key-10293")).toBe("apikey=[REDACTED]");
    });
  });

  describe("logger logging output", () => {
    it("writes structured logs and redacts context values", () => {
      logger.info("حالة النظام", { password: "123", normal: "yes" });

      expect(logSpy).toHaveBeenCalledTimes(1);
      const firstCall = logSpy.mock.calls[0];
      expect(firstCall).toBeDefined();
      const parsed = JSON.parse(firstCall![0] as string);
      
      expect(parsed.level).toBe("INFO");
      expect(parsed.message).toBe("حالة النظام");
      expect(parsed.context.password).toBe("[REDACTED]");
      expect(parsed.context.normal).toBe("yes");
      expect(parsed.timestamp).toBeDefined();
    });

    it("serializes and redacts Error stack properties", () => {
      const err = new Error("Authorization error on path");
      err.stack = "Error: Authorization error on path\n at password=secret_pw";

      logger.error("فشل العملية", err, { token: "token_123" });

      expect(errorSpy).toHaveBeenCalledTimes(1);
      const firstCall = errorSpy.mock.calls[0];
      expect(firstCall).toBeDefined();
      const parsed = JSON.parse(firstCall![0] as string);

      expect(parsed.level).toBe("ERROR");
      expect(parsed.message).toBe("فشل العملية");
      expect(parsed.error.name).toBe("Error");
      expect(parsed.error.message).toBe("Authorization error on path");
      expect(parsed.error.stack).toContain("password=[REDACTED]");
      expect(parsed.context.token).toBe("[REDACTED]");
    });
  });
});
