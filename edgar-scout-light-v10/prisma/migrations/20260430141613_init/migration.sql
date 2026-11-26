-- CreateEnum
CREATE TYPE "MarketTier" AS ENUM ('OTCBB', 'OTCQB', 'OTCQX', 'PINK_CURRENT', 'PINK_LIMITED', 'PINK_NO_INFO', 'GREY', 'EXPERT', 'NYSE', 'NASDAQ', 'OTHER');

-- CreateEnum
CREATE TYPE "FormType" AS ENUM ('F3', 'F3A', 'F4', 'F4A', 'F5');

-- CreateEnum
CREATE TYPE "TableType" AS ENUM ('NON_DERIVATIVE', 'DERIVATIVE');

-- CreateEnum
CREATE TYPE "RestrictedStatus" AS ENUM ('RESTRICTED', 'ELIGIBLE_SOON', 'RELEASED');

-- CreateEnum
CREATE TYPE "Role" AS ENUM ('ADMIN', 'ANALYST', 'VIEWER');

-- CreateTable
CREATE TABLE "Issuer" (
    "id" TEXT NOT NULL,
    "cik" TEXT NOT NULL,
    "ticker" TEXT,
    "name" TEXT NOT NULL,
    "marketTier" "MarketTier" NOT NULL,
    "sicCode" TEXT,
    "stateOfIncorp" TEXT,
    "fiscalYearEnd" TEXT,
    "hqAddress" TEXT,
    "hqCity" TEXT,
    "hqState" TEXT,
    "hqZip" TEXT,
    "hqCountry" TEXT,
    "phone" TEXT,
    "irEmail" TEXT,
    "irContactName" TEXT,
    "transferAgent" TEXT,
    "website" TEXT,
    "avgDailyVolume" INTEGER,
    "marketCapUsd" BIGINT,
    "lastFilingAt" TIMESTAMP(3),
    "passesScreen" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Issuer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Insider" (
    "id" TEXT NOT NULL,
    "cik" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "firstName" TEXT,
    "lastName" TEXT,
    "isEntity" BOOLEAN NOT NULL DEFAULT false,
    "address1" TEXT,
    "address2" TEXT,
    "city" TEXT,
    "state" TEXT,
    "zip" TEXT,
    "country" TEXT,
    "phone" TEXT,
    "email" TEXT,
    "linkedinUrl" TEXT,
    "enrichedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Insider_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "InsiderIssuerLink" (
    "id" TEXT NOT NULL,
    "insiderId" TEXT NOT NULL,
    "issuerId" TEXT NOT NULL,
    "isDirector" BOOLEAN NOT NULL DEFAULT false,
    "isOfficer" BOOLEAN NOT NULL DEFAULT false,
    "isTenPctOwn" BOOLEAN NOT NULL DEFAULT false,
    "isOther" BOOLEAN NOT NULL DEFAULT false,
    "officerTitle" TEXT,
    "firstSeen" TIMESTAMP(3) NOT NULL,
    "lastSeen" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InsiderIssuerLink_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Filing" (
    "id" TEXT NOT NULL,
    "accessionNumber" TEXT NOT NULL,
    "formType" "FormType" NOT NULL,
    "filedAt" TIMESTAMP(3) NOT NULL,
    "periodOfReport" TIMESTAMP(3),
    "issuerId" TEXT NOT NULL,
    "insiderId" TEXT NOT NULL,
    "rawXmlUrl" TEXT NOT NULL,
    "rawHtmlUrl" TEXT,
    "primaryDocUrl" TEXT NOT NULL,
    "blobKey" TEXT,
    "score" INTEGER NOT NULL DEFAULT 0,
    "hasAgedDebt" BOOLEAN NOT NULL DEFAULT false,
    "hasRestricted" BOOLEAN NOT NULL DEFAULT false,
    "footnotesText" TEXT,
    "parsedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Filing_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Transaction" (
    "id" TEXT NOT NULL,
    "filingId" TEXT NOT NULL,
    "insiderId" TEXT NOT NULL,
    "tableType" "TableType" NOT NULL,
    "securityTitle" TEXT NOT NULL,
    "transactionDate" TIMESTAMP(3),
    "transactionCode" TEXT,
    "shares" DECIMAL(20,4),
    "pricePerShare" DECIMAL(20,4),
    "acquiredDisposed" TEXT,
    "ownershipForm" TEXT,
    "natureOfOwner" TEXT,
    "sharesOwnedAfter" DECIMAL(20,4),
    "underlyingTitle" TEXT,
    "underlyingShares" DECIMAL(20,4),
    "exercisePrice" DECIMAL(20,4),
    "exerciseDate" TIMESTAMP(3),
    "expirationDate" TIMESTAMP(3),
    "footnoteIds" TEXT[],

    CONSTRAINT "Transaction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AgedDebt" (
    "id" TEXT NOT NULL,
    "issuerId" TEXT NOT NULL,
    "filingId" TEXT,
    "source" TEXT NOT NULL,
    "sourceUrl" TEXT,
    "noteType" TEXT,
    "principalUsd" DECIMAL(20,2),
    "interestRate" DECIMAL(8,4),
    "originationDate" TIMESTAMP(3),
    "maturityDate" TIMESTAMP(3),
    "ageDays" INTEGER NOT NULL,
    "conversionTerms" TEXT,
    "rationale" TEXT NOT NULL,
    "detectedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AgedDebt_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RestrictedShareLot" (
    "id" TEXT NOT NULL,
    "issuerId" TEXT NOT NULL,
    "filingId" TEXT,
    "insiderId" TEXT,
    "shares" DECIMAL(20,4) NOT NULL,
    "legend" TEXT,
    "rule" TEXT,
    "acquiredAt" TIMESTAMP(3),
    "releasableAt" TIMESTAMP(3),
    "status" "RestrictedStatus" NOT NULL DEFAULT 'RESTRICTED',
    "rationale" TEXT NOT NULL,
    "detectedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RestrictedShareLot_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VolumeSnapshot" (
    "id" TEXT NOT NULL,
    "issuerId" TEXT NOT NULL,
    "asOfDate" TIMESTAMP(3) NOT NULL,
    "adv30" INTEGER NOT NULL,
    "adv90" INTEGER,
    "closePrice" DECIMAL(20,4),
    "source" TEXT NOT NULL,

    CONSTRAINT "VolumeSnapshot_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT,
    "role" "Role" NOT NULL DEFAULT 'ANALYST',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Settings" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "minAdv" INTEGER NOT NULL DEFAULT 15000,
    "lookbackDays" INTEGER NOT NULL DEFAULT 90,
    "tiers" TEXT[],
    "digestCadence" TEXT NOT NULL DEFAULT 'daily',
    "slackWebhook" TEXT,
    "discordWebhook" TEXT,
    "polygonKey" TEXT,
    "openaiKey" TEXT,

    CONSTRAINT "Settings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Export" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "format" TEXT NOT NULL,
    "query" TEXT NOT NULL,
    "blobUrl" TEXT NOT NULL,
    "rowCount" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Export_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Issuer_cik_key" ON "Issuer"("cik");

-- CreateIndex
CREATE INDEX "Issuer_passesScreen_lastFilingAt_idx" ON "Issuer"("passesScreen", "lastFilingAt");

-- CreateIndex
CREATE INDEX "Issuer_ticker_idx" ON "Issuer"("ticker");

-- CreateIndex
CREATE INDEX "Issuer_marketTier_idx" ON "Issuer"("marketTier");

-- CreateIndex
CREATE UNIQUE INDEX "Insider_cik_key" ON "Insider"("cik");

-- CreateIndex
CREATE UNIQUE INDEX "InsiderIssuerLink_insiderId_issuerId_key" ON "InsiderIssuerLink"("insiderId", "issuerId");

-- CreateIndex
CREATE UNIQUE INDEX "Filing_accessionNumber_key" ON "Filing"("accessionNumber");

-- CreateIndex
CREATE INDEX "Filing_formType_filedAt_idx" ON "Filing"("formType", "filedAt");

-- CreateIndex
CREATE INDEX "Filing_issuerId_filedAt_idx" ON "Filing"("issuerId", "filedAt");

-- CreateIndex
CREATE INDEX "Filing_score_idx" ON "Filing"("score");

-- CreateIndex
CREATE INDEX "Transaction_filingId_idx" ON "Transaction"("filingId");

-- CreateIndex
CREATE INDEX "Transaction_transactionDate_idx" ON "Transaction"("transactionDate");

-- CreateIndex
CREATE INDEX "AgedDebt_issuerId_ageDays_idx" ON "AgedDebt"("issuerId", "ageDays");

-- CreateIndex
CREATE INDEX "RestrictedShareLot_issuerId_status_idx" ON "RestrictedShareLot"("issuerId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "VolumeSnapshot_issuerId_asOfDate_key" ON "VolumeSnapshot"("issuerId", "asOfDate");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Settings_userId_key" ON "Settings"("userId");

-- AddForeignKey
ALTER TABLE "InsiderIssuerLink" ADD CONSTRAINT "InsiderIssuerLink_insiderId_fkey" FOREIGN KEY ("insiderId") REFERENCES "Insider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InsiderIssuerLink" ADD CONSTRAINT "InsiderIssuerLink_issuerId_fkey" FOREIGN KEY ("issuerId") REFERENCES "Issuer"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Filing" ADD CONSTRAINT "Filing_issuerId_fkey" FOREIGN KEY ("issuerId") REFERENCES "Issuer"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Filing" ADD CONSTRAINT "Filing_insiderId_fkey" FOREIGN KEY ("insiderId") REFERENCES "Insider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Transaction" ADD CONSTRAINT "Transaction_filingId_fkey" FOREIGN KEY ("filingId") REFERENCES "Filing"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Transaction" ADD CONSTRAINT "Transaction_insiderId_fkey" FOREIGN KEY ("insiderId") REFERENCES "Insider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AgedDebt" ADD CONSTRAINT "AgedDebt_issuerId_fkey" FOREIGN KEY ("issuerId") REFERENCES "Issuer"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AgedDebt" ADD CONSTRAINT "AgedDebt_filingId_fkey" FOREIGN KEY ("filingId") REFERENCES "Filing"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RestrictedShareLot" ADD CONSTRAINT "RestrictedShareLot_issuerId_fkey" FOREIGN KEY ("issuerId") REFERENCES "Issuer"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RestrictedShareLot" ADD CONSTRAINT "RestrictedShareLot_filingId_fkey" FOREIGN KEY ("filingId") REFERENCES "Filing"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VolumeSnapshot" ADD CONSTRAINT "VolumeSnapshot_issuerId_fkey" FOREIGN KEY ("issuerId") REFERENCES "Issuer"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Settings" ADD CONSTRAINT "Settings_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Export" ADD CONSTRAINT "Export_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
