"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useCart, Product } from "@/context/CartContext";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";

export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id as string;
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const { addToCart } = useCart();

  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/products/${id}`)
      .then(res => {
        setProduct(res.data);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="py-32 text-center">Loading...</div>;
  if (!product) return <div className="py-32 text-center">Product not found.</div>;

  const colors = Array.isArray(product.colors) ? product.colors : (product.colors ? JSON.parse(product.colors as string) : []);
  const sizes = Array.isArray(product.sizes) ? product.sizes : (product.sizes ? JSON.parse(product.sizes as string) : []);

  const getColorHex = (color: string) => {
    const map: Record<string, string> = {
      black: '#000000', white: '#FFFFFF', navy: '#000080', 
      olive: '#808000', beige: '#F5F5DC', red: '#FF0000', 
      blue: '#0000FF', brown: '#8B4513'
    };
    return map[color.toLowerCase()] || color;
  };

  const handleAddToCart = () => {
    if (colors.length > 0 && !selectedColor) {
      toast.error("Please select a color");
      return;
    }
    if (sizes.length > 0 && !selectedSize) {
      toast.error("Please select a size");
      return;
    }
    addToCart(product, selectedColor, selectedSize);
    toast.success("Added to cart!");
  };

  return (
    <main className="max-w-[1280px] mx-auto px-4 py-8 min-h-screen">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Images */}
        <div className="w-full md:w-1/2">
          <div className="aspect-[3/4] bg-gray-100 flex items-center justify-center text-8xl">
            {product.image?.startsWith('http') || product.image?.startsWith('/') ? (
              <img src={product.image} alt={product.name} className="object-cover w-full h-full" />
            ) : (
              <span>{product.image || '📦'}</span>
            )}
          </div>
        </div>

        {/* Details */}
        <div className="w-full md:w-1/2 pt-4">
          <div className="text-sm text-gray-500 mb-2 uppercase tracking-wider">{product.gender} • {product.category}</div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <p className="text-2xl font-bold mb-8">Rp {Number(product.price).toLocaleString('id-ID')}</p>

          {colors.length > 0 && (
            <div className="mb-8">
              <h3 className="font-bold mb-3">COLOR: {selectedColor || 'Select'}</h3>
              <div className="flex gap-2">
                {colors.map((c: string) => (
                  <button 
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`w-10 h-10 border-2 transition-all ${selectedColor === c ? 'border-primary' : 'border-gray-200 hover:border-gray-400'}`}
                    style={{ backgroundColor: getColorHex(c) }}
                    title={c}
                  />
                ))}
              </div>
            </div>
          )}

          {sizes.length > 0 && (
            <div className="mb-8">
              <h3 className="font-bold mb-3">SIZE: {selectedSize || 'Select'}</h3>
              <div className="flex gap-2 flex-wrap">
                {sizes.map((s: string) => (
                  <button 
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`h-10 px-4 border text-sm font-bold transition-colors ${selectedSize === s ? 'bg-primary text-white border-primary' : 'bg-white text-gray-800 border-gray-300 hover:border-gray-500'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button 
            onClick={handleAddToCart}
            className="w-full md:w-80 bg-primary text-white font-bold h-14 hover:bg-red-700 transition-colors"
          >
            ADD TO CART
          </button>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="font-bold mb-4">Description</h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              {product.description}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
