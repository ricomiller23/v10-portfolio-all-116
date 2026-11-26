import { ClaimParty, VerificationState, CredibilityTier } from "./types";

export interface ClaimPolicyRule {
  party: ClaimParty;
  max_verification: VerificationState;
  requires_corroboration: boolean;
  can_cite_as_fact: boolean;
}

export const CLAIM_PARTY_RULES: Record<ClaimParty, ClaimPolicyRule> = {
  ukraine_official: {
    party: "ukraine_official",
    max_verification: "partially_confirmed",
    requires_corroboration: true,
    can_cite_as_fact: false
  },
  russia_official: {
    party: "russia_official",
    max_verification: "claimed_only",
    requires_corroboration: true,
    can_cite_as_fact: false
  },
  ukraine_media: {
    party: "ukraine_media",
    max_verification: "partially_confirmed",
    requires_corroboration: true,
    can_cite_as_fact: false
  },
  russia_media: {
    party: "russia_media",
    max_verification: "claimed_only",
    requires_corroboration: true,
    can_cite_as_fact: false
  },
  independent_media: {
    party: "independent_media",
    max_verification: "confirmed",
    requires_corroboration: false,
    can_cite_as_fact: true
  },
  analyst: {
    party: "analyst",
    max_verification: "partially_confirmed",
    requires_corroboration: false,
    can_cite_as_fact: true
  },
  osint: {
    party: "osint",
    max_verification: "confirmed",
    requires_corroboration: false,
    can_cite_as_fact: true
  },
  social: {
    party: "social",
    max_verification: "claimed_only",
    requires_corroboration: true,
    can_cite_as_fact: false
  },
  mixed: {
    party: "mixed",
    max_verification: "contested",
    requires_corroboration: true,
    can_cite_as_fact: false
  }
};

/**
 * Enforce verification discipline: a partisan or unverified source can never self-promote
 * to confirmed status without independent wire or sensor corroboration.
 */
export function determineVerification(
  parties: ClaimParty[],
  hasIndependentWire: boolean,
  hasSensorBda: boolean,
  isDisputed: boolean
): VerificationState {
  if (isDisputed) {
    return "contested";
  }

  // Confirmed requires independent wires or verified sensor BDA
  if (hasIndependentWire || hasSensorBda) {
    return "confirmed";
  }

  // Ukrainian official or media alone reaches partially_confirmed at best
  const hasUkrainianReport = parties.some(p => p === "ukraine_official" || p === "ukraine_media");
  if (hasUkrainianReport) {
    return "partially_confirmed";
  }

  // Russian official or social channels stay claimed_only
  return "claimed_only";
}

export function getVerificationBadgeStyle(ver: VerificationState): {
  bg: string;
  color: string;
  border: string;
  label: string;
} {
  switch (ver) {
    case "confirmed":
      return {
        bg: "var(--v-confirmed-bg)",
        color: "var(--v-confirmed)",
        border: "var(--v-confirmed-bd)",
        label: "CONFIRMED"
      };
    case "partially_confirmed":
      return {
        bg: "var(--v-partial-bg)",
        color: "var(--v-partial)",
        border: "var(--v-partial-bd)",
        label: "PARTIALLY CONFIRMED"
      };
    case "claimed_only":
      return {
        bg: "var(--v-claimed-bg)",
        color: "var(--v-claimed)",
        border: "var(--v-claimed-bd)",
        label: "CLAIMED ONLY"
      };
    case "contested":
      return {
        bg: "var(--v-contested-bg)",
        color: "var(--v-contested)",
        border: "var(--v-contested-bd)",
        label: "CONTESTED"
      };
    case "refuted":
      return {
        bg: "var(--v-refuted-bg)",
        color: "var(--v-refuted)",
        border: "var(--v-refuted-bd)",
        label: "REFUTED"
      };
  }
}
