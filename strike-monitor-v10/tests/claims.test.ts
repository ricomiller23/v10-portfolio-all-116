import { describe, it, expect } from "vitest";
import { determineVerification, CLAIM_PARTY_RULES } from "../lib/claims";
import { ClaimParty } from "../lib/types";

describe("Claims Discipline & Anti-Laundering Enforcement (§9)", () => {
  it("official sources alone cannot self-promote to 'confirmed'", () => {
    const ukrOfficial: ClaimParty[] = ["ukraine_official"];
    const verUkr = determineVerification(ukrOfficial, false, false, false);
    expect(verUkr).toBe("partially_confirmed");
    expect(verUkr).not.toBe("confirmed");

    const rusOfficial: ClaimParty[] = ["russia_official"];
    const verRus = determineVerification(rusOfficial, false, false, false);
    expect(verRus).toBe("claimed_only");
    expect(verRus).not.toBe("confirmed");
  });

  it("social / Telegram channel claims alone must stay 'claimed_only'", () => {
    const socialChannel: ClaimParty[] = ["social"];
    const verSocial = determineVerification(socialChannel, false, false, false);
    expect(verSocial).toBe("claimed_only");
    expect(verSocial).not.toBe("confirmed");
    expect(verSocial).not.toBe("partially_confirmed");
  });

  it("independent wire or sensor BDA enables 'confirmed' state", () => {
    const parties: ClaimParty[] = ["ukraine_official"];
    // With independent wire (Reuters/AP/BBC)
    const verWithWire = determineVerification(parties, true, false, false);
    expect(verWithWire).toBe("confirmed");

    // With sensor BDA (NASA FIRMS / satellite)
    const verWithBda = determineVerification(parties, false, true, false);
    expect(verWithBda).toBe("confirmed");
  });

  it("disputed metrics yield 'contested' state regardless of other evidence", () => {
    const parties: ClaimParty[] = ["ukraine_official", "russia_official"];
    const verDisputed = determineVerification(parties, true, true, true);
    expect(verDisputed).toBe("contested");
  });

  it("claim party rules verify official and media channels are not facts without corroboration", () => {
    expect(CLAIM_PARTY_RULES.ukraine_official.can_cite_as_fact).toBe(false);
    expect(CLAIM_PARTY_RULES.russia_official.can_cite_as_fact).toBe(false);
    expect(CLAIM_PARTY_RULES.social.can_cite_as_fact).toBe(false);
    expect(CLAIM_PARTY_RULES.independent_media.can_cite_as_fact).toBe(true);
  });
});
