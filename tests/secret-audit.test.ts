import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import { execSync } from "child_process";

describe("Secret Audit Script", () => {
  it("flags a secret leak and exits with code 1 when a client asset contains service_role signature", () => {
    const tempFile = path.resolve(__dirname, "../build/client/temp-leak-detect.js");
    const parentDir = path.dirname(tempFile);

    if (!fs.existsSync(parentDir)) {
      fs.mkdirSync(parentDir, { recursive: true });
    }

    // Write a leaked service role token simulation
    fs.writeFileSync(tempFile, "const token = 'service_role_secret_key_mock_123';");

    try {
      // Running the audit script should throw due to process exit status 1
      expect(() => {
        execSync("node scripts/secret-audit.js", { stdio: "pipe" });
      }).toThrow();
    } finally {
      if (fs.existsSync(tempFile)) {
        fs.unlinkSync(tempFile);
      }
    }
  });

  it("passes cleanly with exit code 0 when build directories contain no secret structures", () => {
    const output = execSync("node scripts/secret-audit.js", { encoding: "utf8" });
    expect(output).toContain("Security audit passed");
  });
});
