import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";

function dayRange(dateStr?: string) {
  const d = dateStr ? new Date(dateStr) : new Date();
  const start = new Date(d); start.setHours(0,0,0,0);
  const end = new Date(d); end.setHours(23,59,59,999);
  return { start, end };
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const { start, end } = dayRange(searchParams.get("date") || undefined);

  // Operators: payScheme=per_order -> payPerOrder * delivered orders created that day & owned by operator
  const operators = await prisma.operator.findMany();
  const operatorRows = [];
  for (const op of operators) {
    const count = await prisma.order.count({
      where: {
        operatorId: op.id,
        status: "delivered",
        createdAt: { gte: start, lte: end }
      }
    });
    const amount = op.payScheme === "per_order" ? (count * op.payPerOrder) : 0;
    operatorRows.push({ id: op.id, name: op.name, orders: count, amount });
  }

  // Couriers: basePerDelivery + bonusPerSuccess * deliveries with outcome=delivered that day
  const couriers = await prisma.courier.findMany();
  const courierRows = [];
  for (const c of couriers) {
    const count = await prisma.delivery.count({
      where: {
        courierId: c.id,
        outcome: "delivered",
        deliveredAt: { gte: start, lte: end }
      }
    });
    const amount = count * (c.basePerDelivery + c.bonusPerSuccess);
    courierRows.push({ id: c.id, name: c.name, deliveries: count, amount });
  }

  const totals = {
    operators: operatorRows.reduce((s, r) => s + r.amount, 0),
    couriers: courierRows.reduce((s, r) => s + r.amount, 0),
  };

  return NextResponse.json({ date: start.toISOString().slice(0,10), operators: operatorRows, couriers: courierRows, totals });
}
