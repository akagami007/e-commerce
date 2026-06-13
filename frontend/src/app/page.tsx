import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-foreground font-sans">
      <main className="max-w-[1280px] mx-auto px-4 py-8">
        
        {/* Hero Banner Grid (Uniqlo Style) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
          <Link href="/katalog?gender=men" className="relative group overflow-hidden block aspect-[4/3] bg-gray-100">
            <img src="/images/mens_collection_banner_1781346317793.png" className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700" alt="Men's collection" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
            <div className="absolute bottom-8 left-8 text-white">
              <h2 className="text-3xl font-bold mb-2">MEN'S COLLECTION</h2>
              <p className="text-lg font-medium">New Arrivals</p>
            </div>
          </Link>
          <Link href="/katalog?gender=women" className="relative group overflow-hidden block aspect-[4/3] bg-gray-100">
            <img src="/images/womens_collection_banner_1781346328909.png" className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700" alt="Women's collection" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
            <div className="absolute bottom-8 left-8 text-white">
              <h2 className="text-3xl font-bold mb-2">WOMEN'S COLLECTION</h2>
              <p className="text-lg font-medium">Essential Comfort</p>
            </div>
          </Link>
        </div>

        {/* Text Area */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-bold mb-4 tracking-tight">LifeWear</h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            Pakaian yang dirancang untuk membuat hidup semua orang menjadi lebih baik. 
            Gaya yang sederhana, kualitas yang tinggi, dan tahan lama.
          </p>
          <Link href="/katalog" className="inline-block mt-8 bg-black text-white px-8 py-3 font-bold hover:bg-gray-800 transition-colors">
            SHOP NOW
          </Link>
        </div>
      </main>
    </div>
  );
}
