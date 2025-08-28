"use client";
import { useEffect, useState } from "react";

type Lead = { id:number; customerName:string; phone:string; message?:string|null; status:string; createdAt:string };

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [form, setForm] = useState({ customerName:"", phone:"", message:"" });

  const load = async () => {
    const res = await fetch("/api/leads");
    const data = await res.json();
    setLeads(data.leads || []);
  };
  useEffect(() => { load(); }, []);

  const onSubmit = async (e:React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/leads", { method:"POST", body: JSON.stringify(form) });
    setForm({ customerName:"", phone:"", message:"" });
    load();
  };

  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className="card">
        <div className="font-semibold mb-2">Шинэ Lead</div>
        <form className="space-y-2" onSubmit={onSubmit}>
          <div><div className="label">Нэр</div><input className="input" value={form.customerName} onChange={e=>setForm({...form, customerName:e.target.value})} required /></div>
          <div><div className="label">Утас</div><input className="input" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} required /></div>
          <div><div className="label">Мессеж</div><textarea className="input" value={form.message} onChange={e=>setForm({...form, message:e.target.value})} /></div>
          <button className="btn btn-primary">Хадгалах</button>
        </form>
      </div>
      <div className="card md:col-span-2">
        <div className="font-semibold mb-2">Lead жагсаалт</div>
        <table className="table">
          <thead><tr><th>ID</th><th>Нэр</th><th>Утас</th><th>Статус</th><th>Огноо</th></tr></thead>
          <tbody>
          {leads.map(l => (
            <tr key={l.id}>
              <td>{l.id}</td>
              <td>{l.customerName}</td>
              <td>{l.phone}</td>
              <td><span className="badge">{l.status}</span></td>
              <td>{new Date(l.createdAt).toLocaleString()}</td>
            </tr>
          ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
