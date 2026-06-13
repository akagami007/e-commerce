import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <div className="bg-white border-b border-gray-200 py-4">
        <div className="max-w-[1280px] mx-auto px-4 flex gap-6">
          <Link href="/admin/products" className="font-bold text-gray-500 hover:text-black uppercase text-sm">Product Management</Link>
          <Link href="/admin/orders" className="font-bold text-gray-500 hover:text-black uppercase text-sm">Incoming Orders</Link>
        </div>
      </div>
      {children}
    </div>
  );
}
