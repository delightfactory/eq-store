import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
// @ts-expect-error - Import ESLint config which is in JS format
import eslintConfig from "../eslint.config.js";

describe("Import boundaries check", () => {
  it("defines restricted server imports inside ESLint configuration blocks", () => {
    // Locate the ESLint configuration block targeting client modules/components
    const clientBlock = eslintConfig.find((block: unknown) => {
      const b = block as { files?: string[] };
      return b.files && b.files.includes("app/components/**/*.{ts,tsx}");
    }) as { files?: string[]; rules?: Record<string, any> } | undefined;

    expect(clientBlock).toBeDefined();
    expect(clientBlock?.files).toContain("app/**/*.client.ts");
    expect(clientBlock?.files).toContain("app/**/*.client.tsx");
    
    const restriction = clientBlock?.rules?.["no-restricted-imports"];
    expect(restriction).toBeDefined();

    const pattern = restriction?.[1]?.patterns?.[0];
    expect(pattern).toBeDefined();
    expect(pattern.group).toContain("**/server/**");
    expect(pattern.group).toContain("**/*.server");
  });

  it("statically verifies that no UI components in app/components/ import server-only modules", () => {
    const componentsDir = path.resolve(__dirname, "../app/components");

    function checkImports(dir: string) {
      if (!fs.existsSync(dir)) return;
      const files = fs.readdirSync(dir, { withFileTypes: true });

      for (const file of files) {
        const fullPath = path.join(dir, file.name);
        if (file.isDirectory()) {
          checkImports(fullPath);
        } else if (file.isFile() && /\.(ts|tsx)$/.test(file.name)) {
          const content = fs.readFileSync(fullPath, "utf-8");
          // Regex matching imports containing ".server" or "/server/"
          const matches = content.match(/from\s+['"].*(\.server|server\/).*['"]/gi);
          expect(matches).toBeNull();
        }
      }
    }

    checkImports(componentsDir);
  });
});
