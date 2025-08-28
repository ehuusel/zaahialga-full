"use client";
import { useEffect, useState } from "react";

type OperatorRow = { id:number; name:string; orders:number; amount:number };
type CourierRow  = { id:number; name:string; deliveries:number; amount:number };
type Result = { date:string; operators:OperatorRow[]; couriers:CourierRow[]; totals:{ operators:number; couriers:number } };

export default function PayrollPage() {
  const [date, setDate] = useState<string>(() => new Date().toISOString().slice(0,10));
  const [data, setData] = useState<Result | null>(null);

  const load = async () => {
    const res = await fetch("/api/payroll?date=" + date);
    const json = await res.json();
    setData(json);
  };

  useEffect(() => { load(); }, [date]);

  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="card md:col-span-2 flex items-center justify-between">
        <div className="font-semibold">Цалин бодолт (өдөр)</div>
        <input type="date" className="input w-auto" value={date} onChange={e=>setDate(e.target.value)} />
      </div>

      <div className="card">
        <div className="font-semibold mb-2">Оператор</div>
        <table className="table">
          <thead><tr><th>ID</th><th>Нэр</th><th>Захиалга</th><th>Дүн (₮)</th></tr></thead>
          <tbody>
            {data?.operators?.map(r => (
              <tr key={r.id}><td>{r.id}</td><td>{r.name}</td><td>{r.orders}</td><td>{r.amount.toLocaleString("mn-MN")} ₮</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <div className="font-semibold mb-2">Хүргэлт</div>
        <table className="table">
          <thead><tr><th>ID</th><th>Нэр</th><th>Амжилттай</th><th>Дүн (₮)</th></tr></thead>
          <tbody>
            {data?.couriers?.map(r => (
              <tr key={r.id}><td>{r.id}</td><td>{r.name}</td><td>{r.deliveries}</td><td>{r.amount.toLocaleString("mn-MN")} ₮</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card md:col-span-2">
        <div className="font-semibold">Нийт дүн</div>
        <div>Операторууд: {data?.totals.operators.toLocaleString("mn-MN")} ₮</div>
        <div>Курьерууд: {data?.totals.couriers.toLocaleString("mn-MN")} ₮</div>
      </div>
    </div>
  );
}
