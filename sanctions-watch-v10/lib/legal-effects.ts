export interface LegalEffect {
  list: string;
  authority: string;
  summary: string;
  statutoryBasis: string;
  documentUrl: string;
}

export const LEGAL_EFFECT_REGISTRY: Record<string, LegalEffect> = {
  "ofac-sdn": {
    list: "Specially Designated Nationals (SDN) List",
    authority: "US Department of the Treasury (OFAC)",
    summary: "Blocks all property and interests in property within US jurisdiction. US persons strictly prohibited from engaging in any transactions or dealings.",
    statutoryBasis: "IEEPA (50 U.S.C. § 1701 et seq.) / National Emergencies Act",
    documentUrl: "https://sanctionslist.ofac.treas.gov/Home/SdnList"
  },
  "bis-entity-list": {
    list: "Entity List (Supplement No. 4 to Part 744)",
    authority: "US Department of Commerce (BIS)",
    summary: "Imposes specific export, re-export, and transfer (in-country) license requirements for all items subject to the Export Administration Regulations (EAR), with presumption of denial.",
    statutoryBasis: "Export Control Reform Act of 2018 (ECRA) / 15 CFR Part 744",
    documentUrl: "https://www.federalregister.gov/"
  },
  "uk-ofsi": {
    list: "OFSI Consolidated Sanctions List",
    authority: "UK Office of Financial Sanctions Implementation (OFSI)",
    summary: "Imposes statutory asset freezes and prohibitions against making funds, economic resources, or financial services available directly or indirectly.",
    statutoryBasis: "Sanctions and Anti-Money Laundering Act 2018 (SAMLA)",
    documentUrl: "https://www.gov.uk/government/publications/the-uk-sanctions-list"
  },
  "eu-consolidated": {
    list: "EU Consolidated Financial Sanctions List (FSF)",
    authority: "European External Action Service (EEAS) / EU Council",
    summary: "Freezes all funds and economic resources belonging to, owned, held, or controlled by designated persons across EU member state jurisdictions.",
    statutoryBasis: "Treaty on the Functioning of the European Union (TFEU) Art. 215",
    documentUrl: "https://webgate.ec.europa.eu/fsd/fsf"
  },
  "un-consolidated": {
    list: "UN Security Council Consolidated List",
    authority: "United Nations Security Council",
    summary: "Mandatory Chapter VII global targeted financial sanctions, asset freezes, arms embargoes, and international travel bans binding on all UN member states.",
    statutoryBasis: "Charter of the United Nations, Chapter VII",
    documentUrl: "https://main.un.org/securitycouncil/en/content/un-sc-consolidated-list"
  }
};
