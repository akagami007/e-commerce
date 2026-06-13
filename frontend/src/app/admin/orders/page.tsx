"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/orders").then(res => setOrders(res.data));
  }, []);

  return (
    <main className="max-w-[1280px] mx-auto px-4 py-12 min-h-screen">
      <h2 className="text-2xl font-bold mb-8">INCOMING ORDERS</h2>
      
      <div className="bg-white p-6 border border-gray-200 overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-gray-300">
              <th className="p-3">Order ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Items</th>
              <th className="p-3">Total</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o: any) => (
              <tr key={o.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="p-3 font-mono text-gray-500">#{o.id}</td>
                <td className="p-3">
                  <p className="font-bold">{o.customer_name}</p>
                  <p className="text-gray-500">{o.customer_email}</p>
                </td>
                <td className="p-3">
                  <ul className="list-disc pl-4 space-y-1">
                    {o.items.map((i: any) => (
                      <li key={i.id}>
                        <span className="font-bold">{i.product?.name}</span> (x{i.quantity})
                        <br/>
                        <span className="text-xs text-gray-500">
                          {i.color && `Color: ${i.color}`}
                          {i.color && i.size && ` | `}
                          {i.size && `Size: ${i.size}`}
                        </span>
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="p-3 font-bold">Rp {Number(o.total_price).toLocaleString('id-ID')}</td>
                <td className="p-3">
                  <span className="bg-gray-100 text-black px-3 py-1 text-xs font-bold uppercase border border-gray-300">
                    {o.status}
                  </span>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center p-12 text-gray-500">No incoming orders.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
