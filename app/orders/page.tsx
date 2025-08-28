"use client";
import { useEffect, useState } from "react";

type Order = { id:number; customerName:string; phone:string; addressText:string; status:string; price:number; qty:number; discount:number; deliveryFee:number; createdAt:string };

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [form, setForm] = useState({ productId:1, qty:1, price:0, discount:0, deliveryFee:0, customerName:"", phone:"", addressText:"", district:"", note:"" });

  const load = async () => {
    const res = await fetch("/api/orders");
    const data = await res.json();
    setOrders(data.orders || []);
  };
  useEffect(() => { load(); }, []);

  const onSubmit = async (e:React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/orders", { method:"POST", body: JSON.stringify(form) });
    setForm({ ...form, customerName:"", phone:"", addressText:"", note:"" });
    load();
  };

  const markDelivered = async (id:number) => {
    await fetch("/api/deliveries", { method:"POST", body: JSON.stringify({ orderId:id, action:"delivered" }) });
    load();
  };

  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className="card">
        <div className="font-semibold mb-2">Захиалга үүсгэх</div>
        <form className="space-y-2" onSubmit={onSubmit}>
          <div><div className="label">Бараа ID</div><input className="input" type="number" value={form.productId} onChange={e=>setForm({...form, productId:+e.target.value})} required /></div>
          <div className="grid grid-cols-3 gap-2">
            <div><div className="label">Тоо</div><input className="input" type="number" value={form.qty} onChange={e=>setForm({...form, qty:+e.target.value})} required /></div>
            <div><div className="label">Үнэ</div><input className="input" type="number" value={form.price} onChange={e=>setForm({...form, price:+e.target.value})} required /></div>
            <div><div className="label">Хүргэлт</div><input className="input" type="number" value={form.deliveryFee} onChange={e=>setForm({...form, deliveryFee:+e.target.value})} /></div>
          </div>
          <div><div className="label">Хямдрал</div><input className="input" type="number" value={form.discount} onChange={e=>setForm({...form, discount:+e.target.value})} /></div>
          <div><div className="label">Нэр</div><input className="input" value={form.customerName} onChange={e=>setForm({...form, customerName:e.target.value})} required /></div>
          <div><div className="label">Утас</div><input className="input" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} required /></div>
          <div><div className="label">Хаяг</div><textarea className="input" value={form.addressText} onChange={e=>setForm({...form, addressText:e.target.value})} required /></div>
          <button className="btn btn-primary">Хадгалах</button>
        </form>
      </div>
      <div className="card md:col-span-2">
        <div className="font-semibold mb-2">Захиалгын жагсаалт</div>
        <table className="table">
          <thead><tr><th>ID</th><th>Нэр</th><th>Утас</th><th>Үнэ</th><th>Тоо</th><th>Статус</th><th></th></tr></thead>
          <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.customerName}</td>
              <td>{o.phone}</td>
              <td>{o.price}</td>
              <td>{o.qty}</td>
              <td><span className="badge">{o.status}</span></td>
              <td><button className="btn" onClick={() => markDelivered(o.id)}>Delivered</button></td>
            </tr>
          ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
