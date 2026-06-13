"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ 
    name: "", description: "", price: "", gender: "men", category: "tops", 
    image: "", sizes: "", colors: "" 
  });

  const fetchProducts = () => {
    axios.get("http://127.0.0.1:8000/api/products").then(res => setProducts(res.data));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // parse sizes and colors from comma-separated string to JSON array
      const sizesArray = form.sizes.split(',').map(s => s.trim()).filter(s => s);
      const colorsArray = form.colors.split(',').map(s => s.trim()).filter(s => s);

      const payload = { ...form, sizes: sizesArray, colors: colorsArray };
      await axios.post("http://127.0.0.1:8000/api/products", payload);
      setForm({ name: "", description: "", price: "", gender: "men", category: "tops", image: "", sizes: "", colors: "" });
      fetchProducts();
      toast.success("Produk berhasil ditambahkan");
    } catch (error) {
      console.error(error);
      toast.error("Gagal menambah produk");
    }
  };

  const deleteProduct = async (id: number) => {
    if(!confirm("Yakin hapus?")) return;
    try {
      await axios.delete(`http://127.0.0.1:8000/api/products/${id}`);
      fetchProducts();
      toast.success("Produk berhasil dihapus");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold mb-8">PRODUCT MANAGEMENT</h2>
      
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1 bg-white p-6 border border-gray-200 h-fit">
          <h3 className="font-bold text-sm mb-4 uppercase">Add New Product</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input required placeholder="Product Name" className="w-full border p-2 text-sm focus:outline-none focus:border-black" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
            <input required type="number" placeholder="Price (Rp)" className="w-full border p-2 text-sm focus:outline-none focus:border-black" value={form.price} onChange={e => setForm({...form, price: e.target.value})} />
            
            <div className="flex gap-2">
              <select className="w-1/2 border p-2 text-sm focus:outline-none focus:border-black" value={form.gender} onChange={e => setForm({...form, gender: e.target.value})}>
                <option value="men">Men</option>
                <option value="women">Women</option>
                <option value="kids">Kids</option>
                <option value="baby">Baby</option>
              </select>
              <select className="w-1/2 border p-2 text-sm focus:outline-none focus:border-black" value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                <option value="tops">Tops</option>
                <option value="bottoms">Bottoms</option>
                <option value="outerwear">Outerwear</option>
                <option value="accessories">Accessories</option>
              </select>
            </div>

            <input placeholder="Sizes (e.g. S, M, L)" className="w-full border p-2 text-sm focus:outline-none focus:border-black" value={form.sizes} onChange={e => setForm({...form, sizes: e.target.value})} />
            <input placeholder="Colors (e.g. Black, White)" className="w-full border p-2 text-sm focus:outline-none focus:border-black" value={form.colors} onChange={e => setForm({...form, colors: e.target.value})} />
            
            <textarea placeholder="Description" className="w-full border p-2 text-sm focus:outline-none focus:border-black" value={form.description} onChange={e => setForm({...form, description: e.target.value})}></textarea>
            <input placeholder="Image URL" className="w-full border p-2 text-sm focus:outline-none focus:border-black" value={form.image} onChange={e => setForm({...form, image: e.target.value})} />
            
            <button className="w-full bg-black text-white py-3 font-bold text-sm hover:bg-gray-800">SAVE PRODUCT</button>
          </form>
        </div>

        <div className="md:col-span-2 bg-white p-6 border border-gray-200 overflow-x-auto">
          <h3 className="font-bold text-sm mb-4 uppercase">Product List</h3>
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-gray-300">
                <th className="p-2">Name</th>
                <th className="p-2">Gender</th>
                <th className="p-2">Price</th>
                <th className="p-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p: any) => (
                <tr key={p.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="p-2 font-bold">{p.name}</td>
                  <td className="p-2 uppercase text-xs text-gray-500">{p.gender}</td>
                  <td className="p-2">Rp {Number(p.price).toLocaleString('id-ID')}</td>
                  <td className="p-2 text-right">
                    <button onClick={() => deleteProduct(p.id)} className="text-primary font-bold hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
