export function calcBoostMetrics(spendUsdCents: number, orders: number, cpaTargetUsdCents = 100) {
  const actualCPA = orders > 0 ? spendUsdCents / orders : Infinity;
  const expectedOrders = spendUsdCents / cpaTargetUsdCents;
  const gap = expectedOrders - orders;
  return { actualCPA, expectedOrders, gap };
}
export function formatUSDc(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}
export function formatMNT(v: number) {
  return new Intl.NumberFormat("mn-MN").format(v) + " ₮";
}
