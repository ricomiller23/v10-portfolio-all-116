// app/api/3a10-filings/[id]/route.ts

import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const filing = await db.filings_3a10.findUnique({
      where: { id }
    });

    if (!filing) {
      return NextResponse.json({ error: "Filing not found" }, { status: 404 });
    }

    return NextResponse.json({ data: filing });
  } catch (error: any) {
    console.error("[3A10_GET_BY_ID]", error);
    return NextResponse.json({ error: "Failed to fetch filing details", details: error.message || String(error) }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const body = await request.json();
    const {
      isReviewed,
      isRelevant,
      relevanceScore,
      outreachStatus,
      outreachContactId,
      notes,
      transactionType,
      securitiesBeingExchanged,
      valueOfSecurities,
      numberOfShares,
      courtApproval,
      courtApprovalDate,
      exchangeRatio,
      beneficialHolders,
      securityType,
      restrictionDetails,
      holdingPeriod,
      legalCounsel,
      accountingFirm,
      dealValue
    } = body;

    const current = await db.filings_3a10.findUnique({
      where: { id }
    });

    if (!current) {
      return NextResponse.json({ error: "Filing not found" }, { status: 404 });
    }

    const updated = await db.filings_3a10.update({
      where: { id },
      data: {
        is_new: false, // Turn off new badge once modified or reviewed
        is_reviewed: isReviewed !== undefined ? isReviewed : current.is_reviewed,
        is_relevant: isRelevant !== undefined ? isRelevant : current.is_relevant,
        relevance_score: relevanceScore !== undefined ? relevanceScore : current.relevance_score,
        outreach_status: outreachStatus !== undefined ? outreachStatus : current.outreach_status,
        outreach_contact_id: outreachContactId !== undefined ? outreachContactId : current.outreach_contact_id,
        transaction_type: transactionType !== undefined ? transactionType : current.transaction_type,
        securities_being_exchanged: securitiesBeingExchanged !== undefined ? securitiesBeingExchanged : current.securities_being_exchanged,
        value_of_securities: valueOfSecurities !== undefined ? valueOfSecurities : current.value_of_securities,
        number_of_shares: numberOfShares !== undefined ? numberOfShares : current.number_of_shares,
        court_approval: courtApproval !== undefined ? courtApproval : current.court_approval,
        court_approval_date: courtApprovalDate !== undefined ? (courtApprovalDate ? new Date(courtApprovalDate) : null) : current.court_approval_date,
        exchange_ratio: exchangeRatio !== undefined ? exchangeRatio : current.exchange_ratio,
        beneficial_holders: beneficialHolders !== undefined ? beneficialHolders : current.beneficial_holders,
        security_type: securityType !== undefined ? securityType : current.security_type,
        restriction_details: restrictionDetails !== undefined ? restrictionDetails : current.restriction_details,
        holding_period: holdingPeriod !== undefined ? holdingPeriod : current.holding_period,
        legal_counsel: legalCounsel !== undefined ? legalCounsel : current.legal_counsel,
        accounting_firm: accountingFirm !== undefined ? accountingFirm : current.accounting_firm,
        deal_value: dealValue !== undefined ? dealValue : current.deal_value
      }
    });

    return NextResponse.json({ data: updated });
  } catch (error: any) {
    console.error("[3A10_PUT_BY_ID]", error);
    return NextResponse.json({ error: "Failed to update filing", details: error.message || String(error) }, { status: 500 });
  }
}
