import Link from "next/link";

import { CartIndicator } from "@/features/cart";

import styles from "../../styles/index.module.scss";

export function Header() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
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