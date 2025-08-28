import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";

export async function GET() {
  const deliveries = await prisma.delivery.findMany({ orderBy: { id: "desc" } });
  return NextResponse.json({ deliveries });
}

export async function POST(req: Request) {
  const body = await req.json();
  const orderId = Number(body.orderId);

  if (body.action === "delivered") {
    const deliveredAt = new Date();
    await prisma.delivery.update({ where: { orderId }, data: { outcome: "delivered", deliveredAt } });
    await prisma.order.update({ where: { id: orderId }, data: { status: "delivered" } });
    return NextResponse.json({ ok: true });
  }

  if (body.action === "failed") {
    await prisma.delivery.update({ where: { orderId }, data: { outcome: "failed" } });
    await prisma.order.update({ where: { id: orderId }, data: { status: "failed" } });
    return NextResponse.json({ ok: true });
  }

  if (body.action === "assign") {
    await prisma.delivery.update({ where: { orderId }, data: { courierId: body.courierId ?? null, assignedAt: new Date() } });
    await prisma.order.update({ where: { id: orderId }, data: { status: "out_for_delivery" } });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
