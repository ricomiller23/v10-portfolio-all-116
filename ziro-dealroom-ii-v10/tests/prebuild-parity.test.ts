import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";

describe("Prebuild Parity & Rule 9 Assertion Suite", () => {
  it("Rule 9 Compliance: No unearned banned claims in static UI components", () => {
    const filesToCheck = [
      "components/shared/Sidebar.tsx",
      "components/shared/Header.tsx",
      "components/shared/FooterDisclaimer.tsx",
      "components/shared/RaisePill.tsx",
      "components/shared/RaiseCalculator.tsx",
      "components/shared/ConfirmBadge.tsx"
    ];

    const bannedWords = [
      /\b100%\s+accurate\b/i,
      /\b100%\s+verified\b/i,
      /\bcertified\s+accurate\b/i,
      /\bzero\s+risk\b/i,
      /\bexhaustive\s+audit\b/i,
      /\babsolute\s+parity\b/i
    ];

    for (const file of filesToCheck) {
      const fullPath = path.join(process.cwd(), file);
      if (fs.existsSync(fullPath)) {
        const content = fs.readFileSync(fullPath, "utf-8");
        for (const pattern of bannedWords) {
          expect(content).not.toMatch(pattern);
        }
      }
    }
  });

  it("Royal Obsidian 3D Standards: Tokens & Transform utilities exist in globals.css", () => {
    const cssPath = path.join(process.cwd(), "app/globals.css");
    const css = fs.readFileSync(cssPath, "utf-8");

    expect(css).toContain("--gold-bright");
    expect(css).toContain(".perspective-1000");
    expect(css).toContain(".perspective-1200");
    expect(css).toContain(".preserve-3d");
    expect(css).toContain(".card-3d");
    expect(css).toContain(".kpi-podium");
    expect(css).toContain(".btn-gold-3d");
    expect(css).toContain(".crest-badge");
    expect(css).toContain("overflow-x: hidden !important");
  });
});
