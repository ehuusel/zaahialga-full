"use client";
import { useEffect, useState } from "react";

type Delivery = { id:number; orderId:number; outcome?:string|null; assignedAt?:string|null; deliveredAt?:string|null };

export default function DeliveriesPage() {
  const [items, setItems] = useState<Delivery[]>([]);
  const load = async () => {
    const res = await fetch("/api/deliveries");
    const data = await res.json();
    setItems(data.deliveries || []);
  };
  useEffect(() => { load(); }, []);

  const mark = async (id:number, action: "delivered"|"failed") => {
    await fetch("/api/deliveries", { method:"POST", body: JSON.stringify({ orderId:id, action }) });
    load();
  };

  return (
    <div className="card">
      <div className="font-semibold mb-2">Хүргэлт</div>
      <table className="table">
        <thead><tr><th>ID</th><th>Order</th><th>Outcome</th><th>Assigned</th><th>Delivered</th><th></th></tr></thead>
        <tbody>
          {items.map(d => (
            <tr key={d.id}>
              <td>{d.id}</td>
              <td>#{d.orderId}</td>
              <td>{d.outcome ?? "—"}</td>
              <td>{d.assignedAt ? new Date(d.assignedAt).toLocaleString() : "—"}</td>
              <td>{d.deliveredAt ? new Date(d.deliveredAt).toLocaleString() : "—"}</td>
              <td className="flex gap-2">
                <button className="btn" onClick={() => mark(d.orderId, "delivered")}>Delivered</button>
                <button className="btn" onClick={() => mark(d.orderId, "failed")}>Failed</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
