import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";

export async function GET() {
  const leads = await prisma.lead.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ leads });
}

export async function POST(req: Request) {
  const body = await req.json();
  const lead = await prisma.lead.create({
    data: {
      source: "manual",
      customerName: body.customerName,
      phone: body.phone,
      message: body.message || null,
      status: "new",
    },
  });
  return NextResponse.json({ lead }, { status: 201 });
}
