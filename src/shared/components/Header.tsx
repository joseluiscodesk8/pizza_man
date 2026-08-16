import Link from "next/link";

import { CartIndicator } from "@/features/cart";

export function Header() {
  return (
    <header>
      <nav>
        <Link href="/menu">
          🍕 Pizzería
        </Link>

        <div>
          <Link href="/menu">
            Menú
          </Link>

          <CartIndicator />
        </div>
      </nav>
    </header>
  );
}