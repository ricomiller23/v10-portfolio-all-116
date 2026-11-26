import { describe, it, expect, beforeEach } from "vitest";
import { dealroomStore } from "../lib/db/store";

describe("ZIRO Deal Room — Acceptance Test Suite", () => {
  it("Test 3 & 4: Editing a fact updates live values and writes to fact history", () => {
    const originalTarget = dealroomStore.getFact("raise.target");
    expect(originalTarget).toBeDefined();

    // Update fact
    dealroomStore.updateFact("raise.target", 1500000, "Board resolution increasing tranche capacity");
    const updatedTarget = dealroomStore.getFact("raise.target");
    expect(JSON.parse(updatedTarget!.valueJson)).toBe(1500000);

    const history = dealroomStore.getRawState().factHistory;
    expect(history.length).toBeGreaterThan(0);
    const lastEntry = history[history.length - 1];
    expect(lastEntry.key).toBe("raise.target");
    expect(lastEntry.reason).toBe("Board resolution increasing tranche capacity");

    // Reset back to 1000000
    dealroomStore.updateFact("raise.target", 1000000, "Reset to baseline");
    expect(JSON.parse(dealroomStore.getFact("raise.target")!.valueJson)).toBe(1000000);
  });

  it("Test 4: Open Terms ratification system confirms all 4 terms and toggleFactStatus works", () => {
    // All 4 open terms are confirmed
    expect(dealroomStore.getFact("raise.discount")?.status).toBe("confirmed");
    expect(dealroomStore.getFact("raise.interest")?.status).toBe("confirmed");
    expect(dealroomStore.getFact("raise.ownership_cap")?.status).toBe("confirmed");
    expect(dealroomStore.getFact("product.blood_testing.billing")?.status).toBe("confirmed");
    expect(dealroomStore.getOpenTerms().length).toBe(0);

    // Toggle discount to open to verify Amber Confirm badge mechanics
    dealroomStore.toggleFactStatus("raise.discount", "open");
    expect(dealroomStore.getFact("raise.discount")?.status).toBe("open");
    expect(dealroomStore.getOpenTerms().length).toBe(1);

    // Re-resolve and confirm to restore ratification
    dealroomStore.toggleFactStatus("raise.discount", "confirmed");
    expect(dealroomStore.getFact("raise.discount")?.status).toBe("confirmed");
    expect(dealroomStore.getOpenTerms().length).toBe(0);
  });

  it("Test 5: Uploading a new version increments version and preserves previous version history", () => {
    const docBefore = dealroomStore.getDocumentByCode("D-03");
    expect(docBefore).toBeDefined();
    const verCountBefore = docBefore!.versions.length;

    // Upload new version
    const updatedDoc = dealroomStore.uploadDocumentVersion("D-03", "Updated slide 8 valuation comps", "Kelly Kirchhoff");
    expect(updatedDoc.versions.length).toBe(verCountBefore + 1);

    const currentVer = updatedDoc.versions.find(v => v.isCurrent);
    expect(currentVer).toBeDefined();
    expect(currentVer?.version).toBe(verCountBefore + 1);
    expect(currentVer?.changeNote).toBe("Updated slide 8 valuation comps");
    expect(currentVer?.sha256).toBeDefined();
  });

  it("Test 6 & 7: Creating a package send generates a unique token and revoking it works", () => {
    const testContact = dealroomStore.createContact({
      id: "c-001",
      firstName: "Test",
      lastName: "Investor",
      email: "test.investor@example.com",
      accreditedStatus: "verified"
    });

    const send = dealroomStore.createPackageSend({
      packageId: "pkg-investor-intro",
      contactId: testContact.id
    });

    expect(send.token).toBeDefined();
    expect(send.token.startsWith("pkg-")).toBe(true);

    const lookup = dealroomStore.getSendByToken(send.token);
    expect(lookup).toBeDefined();
    expect(lookup?.id).toBe(send.id);

    // Revoke send
    const revoked = dealroomStore.revokeSend(send.id);
    expect(revoked).toBe(true);
    expect(dealroomStore.getSendByToken(send.token)?.revokedAt).toBeDefined();
  });

  it("Test 8: Compliance gate blocks sending offering documents to contacts with unknown accreditation", () => {
    // Create unverified contact
    const unverified = dealroomStore.createContact({
      firstName: "Unaccredited",
      lastName: "Tester",
      email: "unaccredited@test.com",
      accreditedStatus: "unknown"
    });

    // Package with offering document D-08
    const raw = dealroomStore.getRawState();
    raw.packages["pkg-offering-test"] = {
      id: "pkg-offering-test",
      name: "Offering Term Sheet",
      documentCodes: ["D-08", "D-15"]
    };

    expect(() => {
      dealroomStore.createPackageSend({
        packageId: "pkg-offering-test",
        contactId: unverified.id
      });
    }).toThrow(/COMPLIANCE GATE/);
  });

  it("Test 9: Recording an investment updates the raise totals and contact stage", () => {
    const testContact = dealroomStore.createContact({
      id: "c-002",
      firstName: "Fiona",
      lastName: "Gallagher",
      email: "fiona@example.com",
      accreditedStatus: "verified"
    });
    const beforeFacts = dealroomStore.getFacts();
    const initialCommitted = JSON.parse(beforeFacts["raise.committed"].valueJson);

    // Record $50,000 investment
    const inv = dealroomStore.recordInvestment({
      contactId: testContact.id,
      contactName: "Fiona Gallagher",
      amount: 50000,
      status: "committed",
      notes: "Test commitment via unit suite"
    });

    const afterFacts = dealroomStore.getFacts();
    const newCommitted = JSON.parse(afterFacts["raise.committed"].valueJson);
    expect(newCommitted).toBe(initialCommitted + 50000);

    const contact = dealroomStore.getContact("c-002");
    expect(contact?.stage).toBe("Committed");

    // Withdraw investment
    dealroomStore.updateInvestmentStatus(inv.id, "withdrawn");
    const withdrawnFacts = dealroomStore.getFacts();
    expect(JSON.parse(withdrawnFacts["raise.committed"].valueJson)).toBe(initialCommitted);
  });

  it("Test 10: Moving a contact stage writes activity log", () => {
    const contact = dealroomStore.createContact({
      firstName: "Stage",
      lastName: "Tester",
      email: "stagetest@example.com",
      stage: "Lead"
    });

    dealroomStore.updateContactStage(contact.id, "Meeting");
    const updated = dealroomStore.getContact(contact.id);
    expect(updated?.stage).toBe("Meeting");

    const activities = dealroomStore.getRawState().activities;
    const stageChangeAct = activities.find(a => a.contactId === contact.id && a.type === "stage_change");
    expect(stageChangeAct).toBeDefined();
    expect(stageChangeAct?.summary).toContain("Meeting");
  });

  it("Test 14: Token resolution resolves nested formulas and currency filters", () => {
    const resolved = dealroomStore.resolveTokens("Target: {{raise.target|currency}} | Committed: {{raise.committed|currency}}");
    expect(resolved).toContain("$1,000,000");
    expect(resolved).toContain("$150,000");

    const pctResolved = dealroomStore.resolveTokens("Progress: {{pct(raise.committed / raise.target)}}");
    expect(pctResolved).toContain("15.0%");

    const missingResolved = dealroomStore.resolveTokens("Missing: {{nonexistent.key}}");
    expect(missingResolved).toContain("[missing: nonexistent.key]");
  });
  it("Test 15: All certified real documents from ZIRO Master archives are executed with valid file paths, sizes, and SHA-256 hashes", () => {
    const docs = dealroomStore.getDocuments();
    expect(docs.length).toBeGreaterThanOrEqual(16);

    for (const doc of docs) {
      expect(doc.status).toBe("executed");
      expect(doc.versions.length).toBeGreaterThan(0);
      const v = doc.versions[0];
      expect(v.fileUrl).toBeDefined();
      expect(v.fileName).toBeDefined();
      expect(v.size).toBeGreaterThan(0);
      expect(v.sha256).toBeDefined();
      expect(v.sha256.length).toBe(64);
    }

    // Specific key documents check
    const d02 = dealroomStore.getDocumentByCode("D-02");
    expect(d02?.title).toContain("Consumer Product Pitch");
    expect(d02?.versions.some(v => v.fileName === "ZIRO_Consumer_Pitch_v6.pdf")).toBe(true);

    const d03 = dealroomStore.getDocumentByCode("D-03");
    expect(d03?.title).toContain("Investor Pitch Deck");
    expect(d03?.versions.some(v => v.fileName === "ZIRO_Investor_Pitch_v6.pdf")).toBe(true);

    const noteDoc = dealroomStore.getDocumentByCode("D-08");
    expect(noteDoc?.title).toContain("Convertible Promissory Note");
    expect(noteDoc?.versions[0].fileName).toBe("ZIRO_Convertible_Note_Final.docx");

    const d18 = dealroomStore.getDocumentByCode("D-18");
    expect(d18?.versions.some(v => v.fileName === "ZIRO_Investor_Pitch_v6.pptx")).toBe(true);

    const proForma = dealroomStore.getDocumentByCode("D-09");
    expect(proForma?.title).toContain("Pro Forma");
    expect(proForma?.versions[0].fileName).toContain(".xlsx");

    // D-07 and D-10 should be removed
    expect(dealroomStore.getDocumentByCode("D-07")).toBeNull();
    expect(dealroomStore.getDocumentByCode("D-10")).toBeNull();
  });

  it("Test 16: Email dispatch activity logging updates CRM timeline and contact stage", () => {
    const contact = dealroomStore.createContact({
      firstName: "Dispatch",
      lastName: "Target",
      email: "dispatch.target@fund.com",
      stage: "Lead"
    });

    dealroomStore.addActivity(
      contact.id,
      "email_sent",
      "Diligence package dispatched to dispatch.target@fund.com via ricomiller@gmail.com",
      "Eric Miller"
    );

    dealroomStore.updateContactStage(contact.id, "Package sent", "Outbound email transmitted");

    const updated = dealroomStore.getContact(contact.id);
    expect(updated?.stage).toBe("Package sent");

    const activities = dealroomStore.getRawState().activities;
    const emailAct = activities.find(a => a.contactId === contact.id && a.type === "email_sent");
    expect(emailAct).toBeDefined();
    expect(emailAct?.summary).toContain("ricomiller@gmail.com");
  });
});
