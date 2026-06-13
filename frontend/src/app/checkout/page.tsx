"use client";

import { useCart } from "@/context/CartContext";
import { useState } from "react";
import axios from "axios";
import Link from "next/link";

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart();
  const [form, setForm] = useState({ name: "", email: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setStatus("loading");
    try {
      await axios.post("http://127.0.0.1:8000/api/orders", {
        customer_name: form.name,
        customer_email: form.email,
        items: cart.map(item => ({
          product_id: item.id,
          quantity: item.quantity,
          price: item.price,
          size: item.selectedSize || null,
          color: item.selectedColor || null
        }))
      });
      setStatus("success");
      clearCart();
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <main className="max-w-[800px] mx-auto px-4 py-20 text-center min-h-[60vh] flex flex-col justify-center items-center">
        <h2 className="text-4xl font-bold mb-6">ORDER SUCCESSFUL</h2>
        <p className="text-lg text-gray-600 mb-8">Thank you, <span className="font-bold">{form.name}</span>. Your order is being processed.</p>
        <Link href="/katalog" className="bg-black text-white px-8 py-3 font-bold hover:bg-gray-800 transition-colors">CONTINUE SHOPPING</Link>
      </main>
    );
  }

  return (
    <main className="max-w-[1280px] mx-auto px-4 py-12 min-h-screen">
      <h2 className="text-3xl font-bold mb-10 border-b pb-4">CHECKOUT</h2>
      
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Formulir */}
        <div className="w-full lg:w-1/2">
          <h3 className="text-xl font-bold mb-6">Customer Information</h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold mb-2">Full Name <span className="text-primary">*</span></label>
              <input 
                required 
                type="text" 
                className="w-full border border-gray-300 p-3 focus:outline-none focus:border-black" 
                value={form.name}
                onChange={e => setForm({...form, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">Email Address <span className="text-primary">*</span></label>
              <input 
                required 
                type="email" 
                className="w-full border border-gray-300 p-3 focus:outline-none focus:border-black" 
                value={form.email}
                onChange={e => setForm({...form, email: e.target.value})}
              />
            </div>
            <button 
              type="submit" 
              disabled={cart.length === 0 || status === "loading"}
              className="w-full bg-primary text-white py-4 font-bold text-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "loading" ? "PROCESSING..." : "PLACE ORDER"}
            </button>
            {status === "error" && <p className="text-primary font-bold text-sm mt-2">Failed to process order. Try again.</p>}
          </form>
        </div>

        {/* Ringkasan */}
        <div className="w-full lg:w-1/2 bg-gray-50 p-8 h-fit">
          <h3 className="text-xl font-bold mb-6 border-b pb-4">Order Summary</h3>
          {cart.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-gray-500 mb-4">Your cart is empty.</p>
              <Link href="/katalog" className="text-black font-bold underline">Shop Now</Link>
            </div>
          ) : (
            <>
              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto pr-2">
                {cart.map(item => (
                  <div key={item.cartItemId} className="flex gap-4 items-start bg-white p-4 border border-gray-200">
                    <div className="w-20 h-24 bg-gray-100 flex-shrink-0 flex items-center justify-center">
                      {item.image?.startsWith('http') || item.image?.startsWith('/') ? <img src={item.image} className="w-full h-full object-cover"/> : (item.image || '📦')}
                    </div>
                    <div className="flex-grow">
                      <p className="font-bold text-sm mb-1">{item.name}</p>
                      <p className="text-xs text-gray-500 mb-2 uppercase">
                        {item.selectedColor && `Color: ${item.selectedColor}`}
                        {item.selectedColor && item.selectedSize && ` | `}
                        {item.selectedSize && `Size: ${item.selectedSize}`}
                      </p>
                      <div className="flex justify-between items-center mt-auto">
                        <p className="text-sm">Qty: {item.quantity}</p>
                        <p className="font-bold text-sm">Rp {(item.quantity * item.price).toLocaleString('id-ID')}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-300 pt-4 flex justify-between items-center text-xl font-bold">
                <span>Total</span>
                <span>Rp {totalPrice.toLocaleString('id-ID')}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
