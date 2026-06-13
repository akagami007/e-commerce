"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const navLinks = [
    { name: "WOMEN", href: "/katalog?gender=women" },
    { name: "MEN", href: "/katalog?gender=men" },
    { name: "KIDS", href: "/katalog?gender=kids" },
    { name: "BABY", href: "/katalog?gender=baby" },
  ];

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-[1280px] mx-auto flex items-center h-16 px-4">
        {/* Logo */}
        <Link href="/" className="bg-primary text-white font-bold text-xl flex items-center justify-center w-12 h-12 tracking-tighter leading-none p-1">
          SA<br />BO
        </Link>

        {/* Main Categories */}
        <nav className="hidden md:flex ml-10 h-full">
          {navLinks.map(link => (
            <Link
              key={link.name}
              href={link.href}
              className="h-full flex items-center px-4 font-bold text-sm hover:text-primary transition-colors border-b-4 border-transparent hover:border-primary"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right Icons */}
        <div className="ml-auto flex items-center space-x-6">
          <Link href="/admin/products" className="text-gray-700 hover:text-primary text-sm font-bold">
            Admin
          </Link>
          <Link href="/checkout" className="relative text-gray-700 hover:text-primary flex items-center gap-1">
            🛒
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
