// Sensitive keys to redact from logs
const SENSITIVE_KEYS = [
  "password",
  "token",
  "cookie",
  "authorization",
  "auth",
  "key",
  "secret",
  "jwt",
  "pass",
  "passwd",
  "apikey",
  "signature"
];

/**
 * Recursively scans and redacts sensitive information from log payloads.
 */
export function redactSensitive(data: unknown): unknown {
  if (data === null || data === undefined) {
    return data;
  }

  if (Array.isArray(data)) {
    return data.map(item => redactSensitive(item));
  }

  if (typeof data === "object") {
    const obj = data as Record<string, unknown>;
    const redacted: Record<string, unknown> = {};

    for (const [key, value] of Object.entries(obj)) {
      const isSensitive = SENSITIVE_KEYS.some(sensitiveKey =>
        key.toLowerCase().includes(sensitiveKey)
      );

      if (isSensitive) {
        redacted[key] = "[REDACTED]";
      } else {
        redacted[key] = redactSensitive(value);
      }
    }
    return redacted;
  }

  // If the data is a string, check if it contains a token or key pattern and redact it
  if (typeof data === "string") {
    let sanitized = data;
    // Redact Bearer tokens, cookies, passwords, keys, and authorization headers in string messages
    sanitized = sanitized.replace(/(Bearer\s+)[a-zA-Z0-9-._~+/]+=*/gi, "$1[REDACTED]");
    sanitized = sanitized.replace(/(key=|secret=|password=|cookie=|authorization=|apikey=)[a-zA-Z0-9-._~+/]+/gi, "$1[REDACTED]");
    return sanitized;
  }

  return data;
}

function formatError(error: unknown): unknown {
  if (error instanceof Error) {
    return redactSensitive({
      name: error.name,
      message: error.message,
      stack: error.stack,
    });
  }
  return redactSensitive(error);
}

export const logger = {
  info(message: string, context?: Record<string, unknown>) {
    console.log(JSON.stringify({
      level: "INFO",
      message: redactSensitive(message),
      context: redactSensitive(context),
      timestamp: new Date().toISOString()
    }));
  },

  warn(message: string, context?: Record<string, unknown>) {
    console.warn(JSON.stringify({
      level: "WARN",
      message: redactSensitive(message),
      context: redactSensitive(context),
      timestamp: new Date().toISOString()
    }));
  },

  error(message: string, error?: unknown, context?: Record<string, unknown>) {
    console.error(JSON.stringify({
      level: "ERROR",
      message: redactSensitive(message),
      error: formatError(error),
      context: redactSensitive(context),
      timestamp: new Date().toISOString()
    }));
  }
};

