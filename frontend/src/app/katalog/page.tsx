"use client";

import { useEffect, useState, Suspense } from "react";
import axios from "axios";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/context/CartContext";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function KatalogContent() {
  const searchParams = useSearchParams();
  const gender = searchParams.get("gender");
  
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    let url = "http://127.0.0.1:8000/api/products";
    if (gender) {
      url += `?gender=${gender}`;
    }
    
    axios.get(url)
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [gender]);

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Sidebar Filter */}
      <aside className="w-full md:w-64 flex-shrink-0 hidden md:block">
        <h3 className="font-bold text-sm mb-3 border-b border-gray-300 pb-2">GENDER</h3>
        <ul className="space-y-3 mb-8 text-sm">
          <li><Link href="/katalog" className={`hover:underline ${!gender ? 'font-bold' : ''}`}>All</Link></li>
          <li><Link href="/katalog?gender=women" className={`hover:underline ${gender === 'women' ? 'font-bold' : ''}`}>WOMEN</Link></li>
          <li><Link href="/katalog?gender=men" className={`hover:underline ${gender === 'men' ? 'font-bold' : ''}`}>MEN</Link></li>
          <li><Link href="/katalog?gender=kids" className={`hover:underline ${gender === 'kids' ? 'font-bold' : ''}`}>KIDS</Link></li>
          <li><Link href="/katalog?gender=baby" className={`hover:underline ${gender === 'baby' ? 'font-bold' : ''}`}>BABY</Link></li>
        </ul>
        <h3 className="font-bold text-sm mb-3 border-b border-gray-300 pb-2">CATEGORY</h3>
        <ul className="space-y-3 text-sm text-gray-600">
          <li><a href="#" className="hover:underline">Tops</a></li>
          <li><a href="#" className="hover:underline">Bottoms</a></li>
          <li><a href="#" className="hover:underline">Outerwear</a></li>
          <li><a href="#" className="hover:underline">Accessories</a></li>
        </ul>
      </aside>

      {/* Main Content */}
      <div className="flex-grow">
        <div className="flex justify-between items-end mb-6 border-b border-gray-200 pb-2">
          <h2 className="text-2xl font-bold uppercase">{gender || 'ALL PRODUCTS'}</h2>
          <span className="text-sm text-gray-500">{products.length} Items</span>
        </div>

        {loading ? (
          <div className="py-32 flex justify-center items-center">
            <div className="w-8 h-8 border-4 border-gray-200 border-t-primary rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
        
        {!loading && products.length === 0 && (
          <div className="py-20 text-center text-gray-500 bg-gray-50">
            No products found.
          </div>
        )}
      </div>
    </div>
  );
}

export default function KatalogPage() {
  return (
    <main className="max-w-[1280px] mx-auto px-4 py-8 min-h-screen">
      <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading catalog...</div>}>
        <KatalogContent />
      </Suspense>
    </main>
  );
}
