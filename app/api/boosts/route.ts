import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";

export async function GET() {
  const [campaigns, spends] = await Promise.all([
    prisma.boostCampaign.findMany({ orderBy: { id: "desc" } }),
    prisma.boostSpendLog.findMany({ orderBy: { date: "desc" } }),
  ]);
  return NextResponse.json({ campaigns, spends });
}

export async function POST(req: Request) {
  const body = await req.json();

  if (body.type === "campaign") {
    const c = await prisma.boostCampaign.create({
      data: {
        productId: Number(body.productId),
        dailyBudgetUsdCents: Math.round(Number(body.dailyBudgetUsd) * 100),
        expectedCpaUsdCents: Math.round(Number(body.expectedCpaUsd) * 100),
        status: "active",
      },
    });
    return NextResponse.json({ campaign: c }, { status: 201 });
  }

  if (body.type === "spend") {
    const date = new Date(body.date);
    const s = await prisma.boostSpendLog.upsert({
      where: { campaignId_date: { campaignId: Number(body.campaignId), date } },
      update: { spendUsdCents: Math.round(Number(body.spendUsd) * 100) },
      create: { campaignId: Number(body.campaignId), date, spendUsdCents: Math.round(Number(body.spendUsd) * 100) },
    });
    return NextResponse.json({ spend: s }, { status: 201 });
  }

  return NextResponse.json({ error: "Invalid request" }, { status: 400 });
}
