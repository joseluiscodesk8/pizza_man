import Link from "next/link";

import { CartIndicatorLoader } from "@/features/cart/components/CartIndicatorLoader";

import styles from "@/styles/index.module.scss";

export function Header() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link href="/">
          🍕 Pizzería
        </Link>

        <ul className={styles.navLinks}>
          <li>
            <Link href="/menu">
              Menú
            </Link>
          </li>

          <li>
            <CartIndicatorLoader />
          </li>
        </ul>
      </nav>
    </header>
  );
}