"use client";
import { useEffect, useMemo, useState } from "react";
import { calcBoostMetrics } from "../../lib/boost";

type Campaign = { id:number; productId:number; dailyBudgetUsdCents:number; expectedCpaUsdCents:number; status:string };
type Spend = { id:number; campaignId:number; date:string; spendUsdCents:number };

export default function BoostsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [spends, setSpends] = useState<Spend[]>([]);

  const load = async () => {
    const res = await fetch("/api/boosts");
    const data = await res.json();
    setCampaigns(data.campaigns || []);
    setSpends(data.spends || []);
  };
  useEffect(() => { load(); }, []);

  const [cForm, setCForm] = useState({ productId: 1, dailyBudgetUsd: 5, expectedCpaUsd: 1 });
  const [sForm, setSForm] = useState({ campaignId: 1, date: new Date().toISOString().slice(0,10), spendUsd: 5 });

  const createCampaign = async (e:React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/boosts", { method: "POST", body: JSON.stringify({ type: "campaign", ...cForm }) });
    load();
  };

  const addSpend = async (e:React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/boosts", { method: "POST", body: JSON.stringify({ type: "spend", ...sForm }) });
    load();
  };

  const metrics = useMemo(() => {
    const m: Record<number, { spend: number; orders: number; cpaTarget: number }> = {};
    for (const c of campaigns) m[c.id] = { spend: 0, orders: 0, cpaTarget: c.expectedCpaUsdCents };
    for (const s of spends) if (m[s.campaignId]) m[s.campaignId].spend += s.spendUsdCents;
    return m;
  }, [campaigns, spends]);

  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className="card">
        <div className="font-semibold mb-2">Campaign үүсгэх</div>
        <form className="space-y-2" onSubmit={createCampaign}>
          <div><div className="label">Product ID</div><input className="input" type="number" value={cForm.productId} onChange={e=>setCForm({...cForm, productId:+e.target.value})} /></div>
          <div><div className="label">Өдрийн төсөв (USD)</div><input className="input" type="number" value={cForm.dailyBudgetUsd} onChange={e=>setCForm({...cForm, dailyBudgetUsd:+e.target.value})} /></div>
          <div><div className="label">Зорилтот CPA (USD)</div><input className="input" type="number" value={cForm.expectedCpaUsd} onChange={e=>setCForm({...cForm, expectedCpaUsd:+e.target.value})} /></div>
          <button className="btn btn-primary">Үүсгэх</button>
        </form>
      </div>

      <div className="card">
        <div className="font-semibold mb-2">Өдрийн spend оруулах</div>
        <form className="space-y-2" onSubmit={addSpend}>
          <div><div className="label">Campaign ID</div><input className="input" type="number" value={sForm.campaignId} onChange={e=>setSForm({...sForm, campaignId:+e.target.value})} /></div>
          <div><div className="label">Огноо</div><input className="input" type="date" value={sForm.date} onChange={e=>setSForm({...sForm, date:e.target.value})} /></div>
          <div><div className="label">Spend (USD)</div><input className="input" type="number" value={sForm.spendUsd} onChange={e=>setSForm({...sForm, spendUsd:+e.target.value})} /></div>
          <button className="btn btn-primary">Нэмэх</button>
        </form>
      </div>

      <div className="card">
        <div className="font-semibold mb-2">Campaign тойм</div>
        <table className="table">
          <thead><tr><th>ID</th><th>Spend</th><th>CPA</th><th>Exp.Orders</th></tr></thead>
          <tbody>
            {campaigns.map(c => {
              const m = metrics[c.id] || { spend: 0, orders: 0, cpaTarget: c.expectedCpaUsdCents };
              const k = calcBoostMetrics(m.spend, m.orders, m.cpaTarget);
              return (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>${(m.spend/100).toFixed(2)}</td>
                  <td>{Number.isFinite(k.actualCPA)?`$${(k.actualCPA/100).toFixed(2)}`:"—"}</td>
                  <td>{k.expectedOrders.toFixed(1)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
