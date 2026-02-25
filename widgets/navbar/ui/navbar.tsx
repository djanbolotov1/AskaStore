"use client";

import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/entities/cart/model/cart.store";

export function Navbar() {
  const count = useCartStore((state) => state.items.length);

  return (
    <header className="border-b p-5 flex justify-between">
      <Link href="/products" className="font-bold text-xl">
        Aska Store
      </Link>

      <Link href="/cart" className="relative">
        <Image src="/cart.png" alt="Cart" width={24} height={24} />
        {count > 0 && (
          <span className="absolute -top-2 -right-4 bg-black text-white text-xs px-2 py-1 rounded-full">
            {count}
          </span>
        )}
      </Link>
    </header>
  );
}
