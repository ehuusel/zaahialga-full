import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";

export async function GET() {
  const orders = await prisma.order.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ orders });
}

export async function POST(req: Request) {
  const body = await req.json();
  if (!body.customerName || !body.phone || !body.addressText) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }
  const order = await prisma.order.create({
    data: {
      leadId: body.leadId ?? null,
      productId: Number(body.productId),
      qty: Number(body.qty || 1),
      price: Number(body.price),
      discount: Number(body.discount || 0),
      deliveryFee: Number(body.deliveryFee || 0),
      customerName: body.customerName,
      phone: body.phone,
      addressText: body.addressText,
      district: body.district || null,
      note: body.note || null,
      operatorId: null,
      status: "confirmed",
    },
  });
  await prisma.delivery.create({ data: { orderId: order.id } });
  return NextResponse.json({ order }, { status: 201 });
}
