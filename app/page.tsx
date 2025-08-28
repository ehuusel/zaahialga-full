import { prisma } from "../lib/prisma";
import { calcBoostMetrics, formatUSDc, formatMNT } from "../lib/boost";

export default async function Page() {
  const todayStart = new Date();
  todayStart.setHours(0,0,0,0);
  const todayEnd = new Date();
  todayEnd.setHours(23,59,59,999);

  const [orders, spends, deliveredCount] = await Promise.all([
    prisma.order.findMany({ where: { createdAt: { gte: todayStart, lte: todayEnd } } }),
    prisma.boostSpendLog.findMany({ where: { date: { gte: todayStart, lte: todayEnd } } }),
    prisma.delivery.count({ where: { deliveredAt: { gte: todayStart, lte: todayEnd }, outcome: "delivered" } }),
  ]);

  const totalOrders = orders.length;
  const revenue = orders.reduce((s, o) => s + o.qty*o.price - o.discount + o.deliveryFee, 0);
  const spendCents = spends.reduce((s, sp) => s + sp.spendUsdCents, 0);
  const { actualCPA, expectedOrders, gap } = calcBoostMetrics(spendCents, totalOrders, 100);

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div className="card"><div className="text-gray-500">Өнөөдрийн захиалга</div><div className="text-3xl font-semibold">{totalOrders}</div></div>
      <div className="card"><div className="text-gray-500">Хүргэлт амжилттай</div><div className="text-3xl font-semibold">{deliveredCount}</div></div>
      <div className="card"><div className="text-gray-500">Орлого</div><div className="text-3xl font-semibold">{formatMNT(revenue)}</div></div>
      <div className="card"><div className="text-gray-500">Spend</div><div className="text-3xl font-semibold">{formatUSDc(spendCents)}</div></div>
      <div className="card"><div className="text-gray-500">CPA (actual)</div><div className="text-3xl font-semibold">{Number.isFinite(actualCPA) ? formatUSDc(Math.round(actualCPA)) : "—"}</div></div>
      <div className="card"><div className="text-gray-500">Таамаг захиалга</div><div className="text-3xl font-semibold">{expectedOrders.toFixed(1)} <span className="badge ml-2">Gap {gap.toFixed(1)}</span></div></div>
    </div>
  );
}
