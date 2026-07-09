import { NavLink } from "react-router-dom";

import { BookIcon, ChartIcon, PersonIcon, SwapIcon } from "../icons";
import styles from "./Sidebar.module.css";

const NAV_ITEMS = [
  { to: "/pessoas", label: "Pessoas", icon: <PersonIcon /> },
  { to: "/transacoes", label: "Transações", icon: <SwapIcon /> },
  { to: "/totais", label: "Totais", icon: <ChartIcon /> },
];

export function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <span className={styles.brandIcon}>
          <BookIcon />
        </span>
        <span className={styles.brandText}>
          <span className={styles.brandName}>Razão</span>
          <span className={styles.brandTagline}>controle de gastos</span>
        </span>
      </div>

      <nav className={styles.nav} aria-label="Navegação principal">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ""}`}
          >
            <span className={styles.linkIcon}>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
