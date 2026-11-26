import fs from "fs";
import path from "path";
import crypto from "crypto";
import { INITIAL_FACTS, INITIAL_DOCUMENTS, INITIAL_STAGES, INITIAL_CONTACTS, INITIAL_INVESTMENTS } from "./seed-data";

export interface Fact {
  id: string;
  key: string;
  label: string;
  valueJson: string;
  type: string;
  unit?: string;
  format?: string;
  source?: string;
  status: "confirmed" | "open" | "superseded";
  note?: string;
  updatedBy: string;
  updatedAt: string;
}

export interface FactHistory {
  id: string;
  factId: string;
  key: string;
  oldValueJson: string;
  newValueJson: string;
  changedBy: string;
  changedAt: string;
  reason?: string;
}

export interface DocumentItem {
  id: string;
  code: string;
  title: string;
  topic: string;
  status: "executed" | "in_progress" | "pending" | "superseded";
  description: string;
  sort: number;
  visible: string;
  versions: DocumentVersion[];
}

export interface DocumentVersion {
  id: string;
  documentId: string;
  version: number;
  fileUrl: string;
  fileName: string;
  mime: string;
  size: number;
  sha256: string;
  changeNote: string;
  uploadedBy: string;
  uploadedAt: string;
  isCurrent: boolean;
}

export interface Contact {
  id: string;
  orgId?: string;
  orgName?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  title?: string;
  country: string;
  type: string;
  source: string;
  tags: string[];
  accreditedStatus: "unknown" | "self_certified" | "verified" | "not_accredited";
  consentStatus: "none" | "opt_in" | "opt_out";
  ownerUserId: string;
  stage: string;
  stageChangedAt: string;
  score: number;
  notes?: string;
  createdAt: string;
}

export interface Investment {
  id: string;
  contactId: string;
  contactName: string;
  amount: number;
  currency: string;
  instrument: string;
  status: "indicated" | "committed" | "docs_sent" | "signed" | "funded" | "withdrawn";
  committedAt: string;
  signedAt?: string | null;
  fundedAt?: string | null;
  wireRef?: string | null;
  accreditedVerified: boolean;
  termsSnapshot?: Record<string, any>;
  notes?: string;
  createdBy: string;
}

export interface PackageSend {
  id: string;
  packageId: string;
  packageName: string;
  contactId: string;
  contactEmail: string;
  token: string;
  sentBy: string;
  sentAt: string;
  expiresAt: string;
  requiresEmailMatch: boolean;
  allowDownloads: boolean;
  watermark: boolean;
  revokedAt?: string | null;
  documentCodes: string[];
  openedAt?: string | null;
  openCount: number;
}

export interface Activity {
  id: string;
  contactId?: string | null;
  userId: string;
  type: string;
  summary: string;
  occurredAt: string;
}

export interface AccessEvent {
  id: string;
  sendId: string;
  contactId: string;
  event: "open" | "view_page" | "view_doc" | "download" | "expire" | "denied";
  target: string;
  durationMs: number;
  ipHash: string;
  userAgent: string;
  createdAt: string;
}

export interface DealroomState {
  facts: Record<string, Fact>;
  factHistory: FactHistory[];
  documents: Record<string, DocumentItem>;
  contacts: Record<string, Contact>;
  stages: Array<{ key: string; label: string; position: number; kind: string }>;
  investments: Record<string, Investment>;
  packages: Record<string, any>;
  packageSends: Record<string, PackageSend>;
  accessEvents: AccessEvent[];
  activities: Array<any>;
  tasks: Array<any>;
  settings: Record<string, any>;
  lastUpdated: string;
}

const SEED_FILE = path.join(process.cwd(), "data", "dealroom_db.json");
const DB_FILE = (process.env.VITEST || process.env.NODE_ENV === "test")
  ? path.join("/tmp", "dealroom_test_db.json")
  : (process.env.VERCEL ? path.join("/tmp", "dealroom_db.json") : SEED_FILE);

function getInitialState(): DealroomState {
  const factsMap: Record<string, Fact> = {};
  for (const f of INITIAL_FACTS) {
    factsMap[f.key] = {
      id: "f-" + crypto.createHash("md5").update(f.key).digest("hex").slice(0, 8),
      key: f.key,
      label: f.label,
      valueJson: f.valueJson,
      type: f.type,
      unit: f.unit,
      source: f.source,
      status: f.status as any,
      note: f.note,
      updatedBy: "system",
      updatedAt: new Date().toISOString(),
    };
  }

  const docsMap: Record<string, DocumentItem> = {};
  for (const d of INITIAL_DOCUMENTS) {
    const docId = "doc-" + d.code.toLowerCase();
    const docDef = d as any;
    const realFileName = docDef.fileName || `${d.code}_${d.title.replace(/[^a-zA-Z0-9]/g, "_")}.pdf`;
    const realMime = docDef.mime || "application/pdf";
    const realSize = docDef.size || 1024 * (120 + d.sort * 15);
    const realSha256 = docDef.sha256 || crypto.createHash("sha256").update(d.title).digest("hex");

    const versions: DocumentVersion[] = [
      {
        id: `ver-${d.code.toLowerCase()}-1`,
        documentId: docId,
        version: 1,
        fileUrl: `/docs/${realFileName}`,
        fileName: realFileName,
        mime: realMime,
        size: realSize,
        sha256: realSha256,
        changeNote: "Certified release sourced from ZIRO Master archives",
        uploadedBy: "Kelly Kirchhoff",
        uploadedAt: "2026-10-10T12:00:00Z",
        isCurrent: true
      }
    ];

    docsMap[d.code] = {
      id: docId,
      code: d.code,
      title: d.title,
      topic: d.topic,
      status: d.status as any,
      description: d.description,
      sort: d.sort,
      visible: "admin,team,viewer",
      versions
    };
  }

  const contactsMap: Record<string, Contact> = {};
  for (const c of INITIAL_CONTACTS) {
    contactsMap[c.id] = {
      ...c,
      source: "Direct / Executive Referral",
      tags: ["Seed", "Tier-1", c.type],
      stageChangedAt: new Date().toISOString(),
      ownerUserId: "admin",
      createdAt: new Date().toISOString(),
    } as unknown as Contact;
  }

  const invMap: Record<string, Investment> = {};
  for (const inv of INITIAL_INVESTMENTS) {
    invMap[inv.id] = {
      ...inv,
      createdBy: "admin",
    } as unknown as Investment;
  }

  const initialSends: Record<string, PackageSend> = {};

  return {
    facts: factsMap,
    factHistory: [],
    documents: docsMap,
    contacts: contactsMap,
    stages: INITIAL_STAGES,
    investments: invMap,
    packages: {
      "pkg-investor-intro": {
        id: "pkg-investor-intro",
        name: "Institutional Investor Introduction",
        description: "Executive pitch deck, clinical trial summary, financial pro forma, term sheet, FAQs",
        audience: "investor",
        documentCodes: ["D-01", "D-02", "D-03", "D-04", "D-09", "D-14"],
      },
      "pkg-clinical-tech": {
        id: "pkg-clinical-tech",
        name: "Clinical & Formulation Diligence",
        description: "InstaMed double-blind study data, pharmacokinetics, oral mucosal delivery whitepaper",
        audience: "technical",
        documentCodes: ["D-04", "D-05", "D-06", "D-12"],
      },
      "pkg-restructuring-otc": {
        id: "pkg-restructuring-otc",
        name: "Corporate Restructuring & OTC Filings",
        description: "20:1 reverse split plan, TWSI corporate filings, cap table pro forma, governance",
        audience: "legal",
        documentCodes: ["D-01", "D-08", "D-11", "D-15"],
      },
      "pkg-executive-briefing": {
        id: "pkg-executive-briefing",
        name: "Executive Briefing Overview",
        description: "High-level opportunity summary, 3 business pillars, and market overview",
        audience: "executive",
        documentCodes: ["D-01", "D-02", "D-03"],
      },
      "pkg-full-dataroom": {
        id: "pkg-full-dataroom",
        name: "Complete Institutional Due Diligence Room",
        description: "Unrestricted access to all 16 certified diligence artifacts across corporate, IP, clinical, and financial",
        audience: "institutional",
        documentCodes: ["D-01", "D-02", "D-03", "D-04", "D-05", "D-06", "D-08", "D-09", "D-11", "D-12", "D-13", "D-14", "D-15", "D-16"],
      },
      "pkg-corporate-wellness": {
        id: "pkg-corporate-wellness",
        name: "Corporate Wellness Pilot Package",
        description: "Employee screening program, commercial pricing, and pilot terms",
        audience: "corporate",
        documentCodes: ["D-02", "D-04", "D-14"],
      }
    },
    packageSends: initialSends,
    accessEvents: [
      {
        id: "evt-001",
        sendId: "send-001",
        contactId: "c-001",
        event: "open",
        target: "/p/investor-demo-token-mayfair-2026",
        durationMs: 45000,
        ipHash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
        userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
        createdAt: "2026-10-10T09:15:00Z"
      },
      {
        id: "evt-002",
        sendId: "send-001",
        contactId: "c-001",
        event: "view_doc",
        target: "D-04",
        durationMs: 120000,
        ipHash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
        userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
        createdAt: "2026-10-10T09:18:00Z"
      }
    ],
    activities: [
      {
        id: "act-001",
        contactId: "c-003",
        userId: "admin",
        type: "investment",
        summary: "Recorded $100,000 commitment from Marcus Vance",
        occurredAt: "2026-10-08T18:00:00Z"
      },
      {
        id: "act-002",
        contactId: "c-005",
        userId: "admin",
        type: "investment",
        summary: "Funded $50,000 anchor check from Declan O'Connor",
        occurredAt: "2026-10-06T15:30:00Z"
      }
    ],
    tasks: [
      {
        id: "t-001",
        contactId: "c-001",
        assigneeId: "admin",
        title: "Send updated term sheet once 20% discount is ratified",
        dueAt: "2026-10-14T17:00:00Z",
        status: "open",
        priority: "high",
        createdBy: "Kelly Kirchhoff"
      },
      {
        id: "t-002",
        contactId: "c-004",
        assigneeId: "admin",
        title: "Follow up on Apex Corporate Wellness pilot proposal",
        dueAt: "2026-10-15T12:00:00Z",
        status: "open",
        priority: "normal",
        createdBy: "admin"
      }
    ],
    settings: {
      showRaiseProgress: true,
      appName: "ZIRO Deal Room",
      companyName: "ZIRO Health",
      notificationEmail: "alerts@zirohealth.com"
    },
    lastUpdated: new Date().toISOString()
  };
}

class DealroomStore {
  private state: DealroomState;
  private filePath: string;

  constructor() {
    this.filePath = DB_FILE;
    this.state = this.load();
  }

  private load(): DealroomState {
    try {
      if (fs.existsSync(this.filePath)) {
        const raw = fs.readFileSync(this.filePath, "utf-8");
        return JSON.parse(raw);
      }
      if (fs.existsSync(SEED_FILE)) {
        const raw = fs.readFileSync(SEED_FILE, "utf-8");
        const state = JSON.parse(raw);
        this.persist(state);
        return state;
      }
    } catch (e) {
      console.warn("Failed to read dealroom_db.json, re-initializing:", e);
    }
    const init = getInitialState();
    this.persist(init);
    return init;
  }

  private persist(state: DealroomState) {
    try {
      const dir = path.dirname(this.filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      state.lastUpdated = new Date().toISOString();
      fs.writeFileSync(this.filePath, JSON.stringify(state, null, 2), "utf-8");
    } catch (e) {
      console.error("Failed to persist dealroom_db.json:", e);
    }
  }

  public getRawState(): DealroomState {
    return this.state;
  }

  // --- FACTS ---
  public getFacts(): Record<string, Fact> {
    const raw = { ...this.state.facts };
    const investments = Object.values(this.state.investments);
    
    let committed = 0;
    let funded = 0;
    const investors = new Set<string>();

    for (const inv of investments) {
      if (["committed", "docs_sent", "signed", "funded"].includes(inv.status)) {
        committed += inv.amount;
        investors.add(inv.contactId);
      }
      if (inv.status === "funded") {
        funded += inv.amount;
      }
    }

    const targetVal = raw["raise.target"] ? JSON.parse(raw["raise.target"].valueJson) : 1000000;
    const remaining = Math.max(0, targetVal - committed);
    const pct = targetVal > 0 ? (committed / targetVal) * 100 : 0;

    // Inject live computed facts
    raw["raise.committed"] = {
      id: "f-comp-committed",
      key: "raise.committed",
      label: "Total Committed",
      valueJson: JSON.stringify(committed),
      type: "currency",
      unit: "USD",
      status: "confirmed",
      note: "Computed live from investments ledger",
      updatedBy: "system",
      updatedAt: new Date().toISOString()
    };

    raw["raise.funded"] = {
      id: "f-comp-funded",
      key: "raise.funded",
      label: "Total Funded",
      valueJson: JSON.stringify(funded),
      type: "currency",
      unit: "USD",
      status: "confirmed",
      note: "Computed live from cleared wire investments",
      updatedBy: "system",
      updatedAt: new Date().toISOString()
    };

    raw["raise.remaining"] = {
      id: "f-comp-remaining",
      key: "raise.remaining",
      label: "Remaining Capacity",
      valueJson: JSON.stringify(remaining),
      type: "currency",
      unit: "USD",
      status: "confirmed",
      note: "Computed live as Target minus Committed",
      updatedBy: "system",
      updatedAt: new Date().toISOString()
    };

    raw["raise.pct_committed"] = {
      id: "f-comp-pct",
      key: "raise.pct_committed",
      label: "Percent Committed",
      valueJson: JSON.stringify(pct.toFixed(1) + "%"),
      type: "percent",
      status: "confirmed",
      note: "Computed live percentage",
      updatedBy: "system",
      updatedAt: new Date().toISOString()
    };

    raw["raise.investor_count"] = {
      id: "f-comp-count",
      key: "raise.investor_count",
      label: "Committed Investor Count",
      valueJson: JSON.stringify(investors.size),
      type: "number",
      status: "confirmed",
      note: "Distinct committed contacts",
      updatedBy: "system",
      updatedAt: new Date().toISOString()
    };

    return raw;
  }

  public getFact(key: string): Fact | null {
    const all = this.getFacts();
    return all[key] || null;
  }

  public getFactValue(key: string, fallback: any = ""): any {
    const f = this.getFact(key);
    if (!f) return fallback;
    try {
      return JSON.parse(f.valueJson);
    } catch {
      return f.valueJson;
    }
  }

  public updateFact(key: string, value: any, reason: string = "Admin update", user: string = "admin"): Fact {
    const old = this.state.facts[key];
    const oldValueJson = old ? old.valueJson : null;
    const newValueJson = typeof value === "string" ? JSON.stringify(value) : JSON.stringify(value);

    const factId = old ? old.id : "f-" + crypto.createHash("md5").update(key).digest("hex").slice(0, 8);
    const updatedFact: Fact = {
      id: factId,
      key,
      label: old ? old.label : key,
      valueJson: newValueJson,
      type: old ? old.type : "text",
      status: "confirmed",
      source: old ? old.source : "Admin update",
      note: old ? old.note : "",
      updatedBy: user,
      updatedAt: new Date().toISOString(),
    };

    this.state.facts[key] = updatedFact;

    this.state.factHistory.push({
      id: "fh-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      factId,
      key,
      oldValueJson: oldValueJson || "",
      newValueJson,
      changedBy: user,
      changedAt: new Date().toISOString(),
      reason
    });

    this.persist(this.state);
    return updatedFact;
  }

  public toggleFactStatus(key: string, status: "confirmed" | "open" | "superseded", user: string = "admin"): Fact {
    if (this.state.facts[key]) {
      this.state.facts[key].status = status;
      this.state.facts[key].updatedAt = new Date().toISOString();
      this.state.facts[key].updatedBy = user;
      this.persist(this.state);
      return this.state.facts[key];
    }
    throw new Error(`Fact not found: ${key}`);
  }

  public getOpenTerms(): Fact[] {
    const facts = Object.values(this.getFacts());
    return facts.filter(f => f.status === "open");
  }

  // --- TOKEN RESOLUTION ---
  public resolveTokens(content: string): string {
    const facts = this.getFacts();

    return content.replace(/\{\{([^}]+)\}\}/g, (_, expression) => {
      const expr = expression.trim();

      // Format filters: e.g. raise.target|currency, close.window|date
      const [keyPart, filter] = expr.split("|").map((s: string) => s.trim());

      // Special helper: pct(a / b)
      if (keyPart.startsWith("pct(") && keyPart.endsWith(")")) {
        const inside = keyPart.slice(4, -1);
        const [numKey, denomKey] = inside.split("/").map((s: string) => s.trim());
        const num = facts[numKey] ? JSON.parse(facts[numKey].valueJson) : 0;
        const denom = facts[denomKey] ? JSON.parse(facts[denomKey].valueJson) : 1;
        const res = denom > 0 ? (Number(num) / Number(denom)) * 100 : 0;
        return `${res.toFixed(1)}%`;
      }

      const fact = facts[keyPart];
      if (!fact) {
        return `<span class="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-mono bg-amber-100 text-amber-800 border border-amber-300 font-medium">[missing: ${keyPart}]</span>`;
      }

      let val = fact.valueJson;
      try {
        val = JSON.parse(fact.valueJson);
      } catch {}

      if (filter === "currency" || fact.type === "currency") {
        return new Intl.NumberFormat("en-US", { style: "currency", currency: fact.unit || "USD", maximumFractionDigits: 0 }).format(Number(val));
      }
      if (filter === "date") {
        return new Date(val).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
      }

      return String(val);
    });
  }

  // --- DOCUMENTS ---
  public getDocuments(): DocumentItem[] {
    return Object.values(this.state.documents).sort((a, b) => a.sort - b.sort);
  }

  public getDocumentByCode(code: string): DocumentItem | null {
    return this.state.documents[code] || null;
  }

  public uploadDocumentVersion(code: string, changeNote: string, user: string = "Kelly Kirchhoff", simulatedSize: number = 245000): DocumentItem {
    const doc = this.state.documents[code];
    if (!doc) throw new Error(`Document code not found: ${code}`);

    const newVersionNum = doc.versions.length + 1;
    // Mark previous versions as non-current
    doc.versions.forEach(v => v.isCurrent = false);

    const dummyContent = `Document ${code} Version ${newVersionNum}\nUpdated by ${user} at ${new Date().toISOString()}\nNote: ${changeNote}`;
    const sha256 = crypto.createHash("sha256").update(dummyContent).digest("hex");

    const newVer: DocumentVersion = {
      id: `ver-${code.toLowerCase()}-${newVersionNum}`,
      documentId: doc.id,
      version: newVersionNum,
      fileUrl: `/docs/${code.toLowerCase()}_v${newVersionNum}.pdf`,
      fileName: `${code}_${doc.title.replace(/[^a-zA-Z0-9]/g, "_")}_v${newVersionNum}.pdf`,
      mime: "application/pdf",
      size: simulatedSize,
      sha256,
      changeNote,
      uploadedBy: user,
      uploadedAt: new Date().toISOString(),
      isCurrent: true
    };

    doc.versions.unshift(newVer);
    doc.status = "executed";
    this.persist(this.state);
    return doc;
  }

  // --- CONTACTS & CRM ---
  public getContacts(): Contact[] {
    return Object.values(this.state.contacts);
  }

  public getContact(id: string): Contact | null {
    return this.state.contacts[id] || null;
  }

  public createContact(c: Partial<Contact>): Contact {
    const id = c.id || ("c-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6));
    const newContact: Contact = {
      id,
      firstName: c.firstName || "Anonymous",
      lastName: c.lastName || "",
      email: c.email || `${id}@example.com`,
      phone: c.phone || "",
      title: c.title || "",
      orgName: c.orgName || "Private",
      country: c.country || "US",
      type: c.type || "investor",
      source: c.source || "inbound",
      tags: c.tags || ["New Lead"],
      accreditedStatus: c.accreditedStatus || "unknown",
      consentStatus: c.consentStatus || "opt_in",
      ownerUserId: "admin",
      stage: c.stage || "Lead",
      stageChangedAt: new Date().toISOString(),
      score: c.score || 50,
      notes: c.notes || "",
      createdAt: new Date().toISOString(),
    };
    this.state.contacts[id] = newContact;

    this.state.activities.push({
      id: "act-" + Date.now(),
      contactId: id,
      userId: "admin",
      type: "note",
      summary: `Created contact ${newContact.firstName} ${newContact.lastName} (${newContact.email})`,
      occurredAt: new Date().toISOString()
    });

    this.persist(this.state);
    return newContact;
  }

  public updateContact(contactId: string, updates: Partial<Contact>, user: string = "admin"): Contact {
    const contact = this.state.contacts[contactId];
    if (!contact) throw new Error("Contact not found");

    if (updates.stage && updates.stage !== contact.stage) {
      this.state.activities.push({
        id: "act-" + Date.now() + "-stage",
        contactId,
        userId: user,
        type: "stage_change",
        summary: `Stage updated from "${contact.stage}" to "${updates.stage}"`,
        occurredAt: new Date().toISOString()
      });
      contact.stageChangedAt = new Date().toISOString();
    }

    if (updates.accreditedStatus && updates.accreditedStatus !== contact.accreditedStatus) {
      this.state.activities.push({
        id: "act-" + Date.now() + "-comp",
        contactId,
        userId: user,
        type: "compliance",
        summary: `Accreditation updated to "${updates.accreditedStatus}"`,
        occurredAt: new Date().toISOString()
      });
    }

    Object.assign(contact, updates);
    this.persist(this.state);
    return contact;
  }

  public addActivity(contactId: string, type: string, summary: string, user: string = "admin"): Activity {
    const act: Activity = {
      id: "act-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      contactId,
      userId: user,
      type,
      summary,
      occurredAt: new Date().toISOString()
    };
    this.state.activities.unshift(act);
    this.persist(this.state);
    return act;
  }

  public updateContactStage(contactId: string, newStage: string, user: string = "admin"): Contact {
    return this.updateContact(contactId, { stage: newStage }, user);
  }

  public deleteContact(contactId: string): boolean {
    if (this.state.contacts[contactId]) {
      delete this.state.contacts[contactId];
      this.persist(this.state);
      return true;
    }
    return false;
  }

  public clearAllContacts(): void {
    this.state.contacts = {};
    this.persist(this.state);
  }

  // --- INVESTMENTS ---
  public getInvestments(): Investment[] {
    return Object.values(this.state.investments);
  }

  public recordInvestment(inv: {
    contactId: string;
    contactName: string;
    amount: number;
    status: "indicated" | "committed" | "docs_sent" | "signed" | "funded" | "withdrawn";
    instrument?: string;
    wireRef?: string;
    notes?: string;
  }, user: string = "admin"): Investment {
    const id = "inv-" + Date.now().toString(36);
    const facts = this.getFacts();

    const termsSnapshot = {
      discount: facts["raise.discount"] ? JSON.parse(facts["raise.discount"].valueJson) : "20%",
      interest: facts["raise.interest"] ? JSON.parse(facts["raise.interest"].valueJson) : "20%",
      ownershipCap: "4.99%",
      snapshotDate: new Date().toISOString()
    };

    const newInv: Investment = {
      id,
      contactId: inv.contactId,
      contactName: inv.contactName,
      amount: inv.amount,
      currency: "USD",
      instrument: inv.instrument || "1-Year Convertible Promissory Note",
      status: inv.status,
      committedAt: new Date().toISOString(),
      fundedAt: inv.status === "funded" ? new Date().toISOString() : null,
      wireRef: inv.wireRef || null,
      accreditedVerified: true,
      termsSnapshot,
      notes: inv.notes || "",
      createdBy: user
    };

    this.state.investments[id] = newInv;

    // Update contact stage automatically if committed or funded
    if (inv.status === "committed" || inv.status === "funded") {
      const contact = this.state.contacts[inv.contactId];
      if (contact && contact.stage !== "Funded") {
        contact.stage = inv.status === "funded" ? "Funded" : "Committed";
        contact.stageChangedAt = new Date().toISOString();
      }
    }

    this.state.activities.push({
      id: "act-" + Date.now(),
      contactId: inv.contactId,
      userId: user,
      type: "investment",
      summary: `Recorded ${inv.status.toUpperCase()} investment of $${inv.amount.toLocaleString()}`,
      occurredAt: new Date().toISOString()
    });

    this.persist(this.state);
    return newInv;
  }

  public updateInvestmentStatus(invId: string, status: Investment["status"]): Investment {
    const inv = this.state.investments[invId];
    if (!inv) throw new Error("Investment not found");

    inv.status = status;
    if (status === "funded" && !inv.fundedAt) {
      inv.fundedAt = new Date().toISOString();
    }
    this.persist(this.state);
    return inv;
  }

  // --- PACKAGES & TRACKED SENDS ---
  public getPackages(): any[] {
    return Object.values(this.state.packages);
  }

  public getPackageSends(): PackageSend[] {
    return Object.values(this.state.packageSends);
  }

  public createPackageSend(opts: {
    packageId: string;
    contactId: string;
    contact?: Contact;
    documentCodes?: string[];
    requiresEmailMatch?: boolean;
    allowDownloads?: boolean;
    watermark?: boolean;
    expiresInDays?: number;
  }, user: string = "admin"): PackageSend {
    let contact = this.state.contacts[opts.contactId];
    if (!contact && (opts as any).contact) {
      contact = (opts as any).contact;
      this.state.contacts[contact.id] = contact;
    }
    if (!contact) throw new Error("Contact not found");

    const pkg = this.state.packages[opts.packageId] || { 
      name: "Custom Diligence Bundle", 
      documentCodes: opts.documentCodes || ["D-01", "D-02", "D-03"] 
    };

    const docCodes = (opts.documentCodes && opts.documentCodes.length > 0)
      ? opts.documentCodes
      : (pkg.documentCodes || ["D-01", "D-02", "D-03"]);

    // Compliance Gate: offering documents require accredited verification
    const offeringDocs = ["D-08", "D-15"];
    const containsOffering = docCodes.some((c: string) => offeringDocs.includes(c));
    if (containsOffering && contact.accreditedStatus === "unknown") {
      throw new Error(`COMPLIANCE GATE: Cannot send offering documents to unverified contact. Contact must be accredited or self-certified.`);
    }

    const sendId = "send-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6);
    const expiresAt = new Date(Date.now() + (opts.expiresInDays || 30) * 86400000).toISOString();

    // Create self-contained HMAC signed token for serverless resilience
    const secret = process.env.AUTH_SECRET || "ziro-secret-dealroom-token-key-2026";
    const payload = {
      id: sendId,
      pkgId: opts.packageId,
      pkgName: pkg.name,
      cId: contact.id,
      cEmail: contact.email,
      docs: docCodes,
      exp: expiresAt,
      dl: opts.allowDownloads !== false,
      wm: opts.watermark !== false,
      by: user
    };
    const b64 = Buffer.from(JSON.stringify(payload)).toString("base64url");
    const hmac = crypto.createHmac("sha256", secret).update(b64).digest("hex").slice(0, 16);
    const token = `pkg-${b64}-${hmac}`;

    const send: PackageSend = {
      id: sendId,
      packageId: opts.packageId,
      packageName: pkg.name,
      contactId: contact.id,
      contactEmail: contact.email,
      token,
      sentBy: user,
      sentAt: new Date().toISOString(),
      expiresAt,
      requiresEmailMatch: !!opts.requiresEmailMatch,
      allowDownloads: opts.allowDownloads !== false,
      watermark: opts.watermark !== false,
      revokedAt: null,
      documentCodes: docCodes,
      openCount: 0
    };

    this.state.packageSends[send.id] = send;

    this.state.activities.push({
      id: "act-" + Date.now(),
      contactId: contact.id,
      userId: user,
      type: "package_sent",
      summary: `Sent package "${pkg.name}" to ${contact.email} (Link: /p/${token})`,
      occurredAt: new Date().toISOString()
    });

    if (contact.stage === "Lead" || contact.stage === "Contacted") {
      contact.stage = "Package sent";
      contact.stageChangedAt = new Date().toISOString();
    }

    this.persist(this.state);
    return send;
  }

  public getSendByToken(token: string): PackageSend | null {
    // 1. Direct match in active state
    for (const send of Object.values(this.state.packageSends)) {
      if (send.token === token) return send;
    }

    // 2. Decode self-contained signed token for cross-lambda / stateless recovery
    if (token && token.startsWith("pkg-") && token.includes("-")) {
      try {
        const parts = token.slice(4).split("-");
        if (parts.length >= 2) {
          const secret = process.env.AUTH_SECRET || "ziro-secret-dealroom-token-key-2026";
          const hmac = parts[parts.length - 1];
          const b64 = parts.slice(0, -1).join("-");
          const expectedHmac = crypto.createHmac("sha256", secret).update(b64).digest("hex").slice(0, 16);
          if (hmac === expectedHmac) {
            const p = JSON.parse(Buffer.from(b64, "base64url").toString("utf-8"));
            const send: PackageSend = {
              id: p.id,
              packageId: p.pkgId || "pkg-investor-intro",
              packageName: p.pkgName || "Diligence Package",
              contactId: p.cId || "unknown",
              contactEmail: p.cEmail,
              token,
              sentBy: p.by || "Kelly Kirchhoff",
              sentAt: new Date().toISOString(),
              expiresAt: p.exp,
              requiresEmailMatch: false,
              allowDownloads: p.dl !== false,
              watermark: p.wm !== false,
              revokedAt: this.state.packageSends[p.id]?.revokedAt || ((this.state as any).revocations?.includes(p.id) ? new Date().toISOString() : null),
              documentCodes: p.docs || ["D-01", "D-02", "D-03"],
              openCount: this.state.packageSends[p.id]?.openCount || 0
            };
            this.state.packageSends[send.id] = send;
            return send;
          }
        }
      } catch (e) {
        console.warn("Could not decode signed token:", e);
      }
    }
    return null;
  }

  public revokeSend(sendId: string): boolean {
    const send = this.state.packageSends[sendId];
    if (send) {
      send.revokedAt = new Date().toISOString();
    }
    if (!(this.state as any).revocations) (this.state as any).revocations = [];
    if (!(this.state as any).revocations.includes(sendId)) {
      (this.state as any).revocations.push(sendId);
    }
    this.persist(this.state);
    return true;
  }

  public logAccessEvent(sendId: string, event: AccessEvent["event"], target: string, durationMs: number = 0, ip: string = "127.0.0.1", userAgent: string = ""): AccessEvent {
    const send = this.state.packageSends[sendId];
    const ipHash = crypto.createHash("sha256").update(ip).digest("hex");

    const evt: AccessEvent = {
      id: "evt-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      sendId,
      contactId: send ? send.contactId : "unknown",
      event,
      target,
      durationMs,
      ipHash,
      userAgent,
      createdAt: new Date().toISOString()
    };

    this.state.accessEvents.unshift(evt);

    if (send) {
      send.openCount += 1;
      if (!send.openedAt) {
        send.openedAt = new Date().toISOString();
      }
      // Update contact stage if opened for first time
      const contact = this.state.contacts[send.contactId];
      if (contact && contact.stage === "Package sent") {
        contact.stage = "Opened";
        contact.stageChangedAt = new Date().toISOString();
      }
    }

    this.persist(this.state);
    return evt;
  }

  // --- STATS & ADMIN ---
  public getAdminStats() {
    const facts = this.getFacts();
    const contacts = this.getContacts();
    const investments = this.getInvestments();
    const openTerms = this.getOpenTerms();
    const sends = this.getPackageSends();

    let committedTotal = 0;
    let fundedTotal = 0;
    for (const inv of investments) {
      if (["committed", "docs_sent", "signed", "funded"].includes(inv.status)) {
        committedTotal += inv.amount;
      }
      if (inv.status === "funded") {
        fundedTotal += inv.amount;
      }
    }

    const target = facts["raise.target"] ? JSON.parse(facts["raise.target"].valueJson) : 1000000;
    const remaining = Math.max(0, target - committedTotal);

    const stageCounts: Record<string, number> = {};
    for (const c of contacts) {
      stageCounts[c.stage] = (stageCounts[c.stage] || 0) + 1;
    }

    return {
      raise: {
        target,
        committed: committedTotal,
        funded: fundedTotal,
        remaining,
        pctCommitted: target > 0 ? ((committedTotal / target) * 100).toFixed(1) : "0",
        investorCount: contacts.filter(c => ["Committed", "Funded"].includes(c.stage)).length,
        averageCheck: committedTotal > 0 ? Math.round(committedTotal / Math.max(1, investments.filter(i => i.status !== "withdrawn").length)) : 0
      },
      contactsCount: contacts.length,
      openTermsCount: openTerms.length,
      packagesSentCount: sends.length,
      stageCounts,
      recentActivities: this.state.activities.slice(0, 10),
      recentAccess: this.state.accessEvents.slice(0, 10)
    };
  }
}

// Global Singleton for Hot Module Reloading in Next.js
declare global {
  var __dealroomStore: DealroomStore | undefined;
}

export const dealroomStore = global.__dealroomStore || new DealroomStore();
if (process.env.NODE_ENV !== "production") {
  global.__dealroomStore = dealroomStore;
}
