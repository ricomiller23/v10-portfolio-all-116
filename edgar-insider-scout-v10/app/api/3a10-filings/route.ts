// app/api/3a10-filings/route.ts

import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "50");
    const search = searchParams.get("search") || "";
    const transactionType = searchParams.get("transactionType");
    const courtApproval = searchParams.get("courtApproval");
    const securityType = searchParams.get("securityType");
    const minValue = searchParams.get("minValue");
    const maxValue = searchParams.get("maxValue");
    const dateRange = searchParams.get("dateRange"); // "7d", "30d", "90d"
    const sortBy = searchParams.get("sortBy") || "filing_date";
    const sortOrder = searchParams.get("sortOrder") || "desc";

    const where: any = {};

    if (search) {
      where.OR = [
        { company_name: { contains: search, mode: "insensitive" } },
        { ticker: { contains: search, mode: "insensitive" } },
        { cik: { contains: search } }
      ];
    }

    if (transactionType) {
      where.transaction_type = transactionType;
    }

    if (courtApproval) {
      where.court_approval = courtApproval === "true";
    }

    if (securityType) {
      where.security_type = securityType;
    }

    // Value filter
    if (minValue || maxValue) {
      where.value_of_securities = {};
      if (minValue) where.value_of_securities.gte = parseFloat(minValue);
      if (maxValue) where.value_of_securities.lte = parseFloat(maxValue);
    }

    // Date range filter
    if (dateRange) {
      const now = new Date();
      let cutOffDate = new Date();
      if (dateRange === "7d") cutOffDate.setDate(now.getDate() - 7);
      else if (dateRange === "30d") cutOffDate.setDate(now.getDate() - 30);
      else if (dateRange === "90d") cutOffDate.setDate(now.getDate() - 90);
      where.filing_date = { gte: cutOffDate };
    }

    const skip = (page - 1) * limit;

    // Allowed sort columns
    const allowedSortFields = ["filing_date", "company_name", "value_of_securities", "number_of_shares", "court_approval_date"];
    const safeSortBy = allowedSortFields.includes(sortBy) ? sortBy : "filing_date";
    const safeSortOrder = sortOrder.toLowerCase() === "asc" ? "asc" : "desc";

    const [rows, count] = await Promise.all([
      db.filings_3a10.findMany({
        where,
        orderBy: { [safeSortBy]: safeSortOrder },
        skip,
        take: limit
      }),
      db.filings_3a10.count({ where })
    ]);

    return NextResponse.json({
      data: rows,
      pagination: {
        total: count,
        page,
        limit,
        pages: Math.ceil(count / limit)
      }
    });
  } catch (error: any) {
    console.error("[3A10_GET]", error);
    return NextResponse.json({ error: "Failed to fetch 3(a)(10) filings", details: error.message || String(error) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      filingId,
      cik,
      companyName,
      ticker,
      filingDate = new Date().toISOString(),
      filingType = "3a10_exemption",
      transactionType,
      securitiesBeingExchanged,
      valueOfSecurities = 0,
      numberOfShares = 0,
      courtApproval = false,
      courtApprovalDate,
      exchangeRatio,
      beneficialHolders = 0,
      securityType,
      restrictionDetails,
      holdingPeriod = 0,
      sourceUrl,
      extractedText,
      extractedBy = "manual",
      confidenceScore = 100,
      isRelevant = true,
      relevanceScore = 100,
      identifiedContacts = [],
      legalCounsel,
      accountingFirm,
      dealValue
    } = body;

    if (!companyName) {
      return NextResponse.json({ error: "companyName is required" }, { status: 400 });
    }

    const newFiling = await db.filings_3a10.create({
      data: {
        filing_id: filingId || null,
        cik: cik || null,
        company_name: companyName,
        ticker: ticker || null,
        filing_date: filingDate ? new Date(filingDate) : null,
        filing_type: filingType,
        transaction_type: transactionType || null,
        securities_being_exchanged: securitiesBeingExchanged || null,
        value_of_securities: valueOfSecurities,
        number_of_shares: numberOfShares,
        court_approval: courtApproval,
        court_approval_date: courtApprovalDate ? new Date(courtApprovalDate) : null,
        exchange_ratio: exchangeRatio || null,
        beneficial_holders: beneficialHolders,
        security_type: securityType || null,
        restriction_details: restrictionDetails || null,
        holding_period: holdingPeriod,
        source_url: sourceUrl || null,
        extracted_text: extractedText || null,
        extracted_by: extractedBy,
        confidence_score: confidenceScore,
        is_new: true,
        is_reviewed: false,
        is_relevant: isRelevant,
        relevance_score: relevanceScore,
        identified_contacts: identifiedContacts,
        outreach_status: "not_contacted",
        legal_counsel: legalCounsel || null,
        accounting_firm: accountingFirm || null,
        deal_value: dealValue || null
      }
    });

    return NextResponse.json({ data: newFiling }, { status: 201 });
  } catch (error: any) {
    console.error("[3A10_POST]", error);
    return NextResponse.json({ error: "Failed to create 3(a)(10) filing", details: error.message || String(error) }, { status: 500 });
  }
}
