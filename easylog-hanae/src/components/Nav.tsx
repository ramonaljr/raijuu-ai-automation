import type { Ref } from "react";
import { CONTENT } from "../content";
import styles from "./Nav.module.css";

/** Top glassmorphic navigation bar for the Hanae hero section. */
export function Nav({ ref }: { ref?: Ref<HTMLElement> }) {
  return (
    <header ref={ref} className={styles.nav}>
      <a href="#" className={styles.brand}>
        {CONTENT.brand}
      </a>

      <nav aria-label="Primary" className={`${styles.pill} ${styles.glass}`}>
        {CONTENT.navLinks.map((label) => (
          <a key={label} href="#" className={styles.link}>
            {label}
          </a>
        ))}
      </nav>

      <button type="button" className={`${styles.menu} ${styles.glass}`}>
        {CONTENT.menuLabel}
      </button>
    </header>
  );
}
