"use client";

import { Product } from "@/context/CartContext";
import Link from "next/link";

export default function ProductCard({ product }: { product: Product }) {
  // Parsing JSON if needed (Laravel casts to array, but via API it arrives as array)
  const colors = Array.isArray(product.colors) ? product.colors : (product.colors ? JSON.parse(product.colors) : []);

  const getColorHex = (color: string) => {
    const map: Record<string, string> = {
      black: '#000000', white: '#FFFFFF', navy: '#000080', 
      olive: '#808000', beige: '#F5F5DC', red: '#FF0000', 
      blue: '#0000FF', brown: '#8B4513'
    };
    return map[color.toLowerCase()] || color;
  };

  return (
    <div className="group flex flex-col h-full bg-white cursor-pointer">
      <Link href={`/produk/${product.id}`} className="block relative aspect-[3/4] bg-accent mb-3 overflow-hidden">
        {product.image?.startsWith('http') || product.image?.startsWith('/') ? (
          <img src={product.image} alt={product.name} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="flex items-center justify-center w-full h-full text-6xl">📦</div>
        )}
      </Link>
      <div className="flex-grow flex flex-col px-1">
        {/* Colors dots mock */}
        <div className="flex gap-1 mb-2">
          {colors.map((c: string, i: number) => (
            <div key={i} className="w-4 h-4 border border-gray-300 shadow-sm" style={{ backgroundColor: getColorHex(c) }}></div>
          ))}
        </div>
        <div className="text-xs text-gray-500 mb-1 uppercase font-bold">{product.gender}</div>
        <Link href={`/produk/${product.id}`} className="font-bold text-sm mb-1 hover:underline line-clamp-2">
          {product.name}
        </Link>
        <p className="font-bold text-lg mt-auto">
          Rp {Number(product.price).toLocaleString('id-ID')}
        </p>
      </div>
    </div>
  );
}
