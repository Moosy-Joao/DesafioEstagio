import styles from "./Spinner.module.css";

export function Spinner() {
  return <span className={styles.spinner} aria-hidden="true" />;
}

export function LoadingSection({ label = "Carregando…" }: { label?: string }) {
  return (
    <div className={styles.section} role="status">
      <Spinner />
      <span>{label}</span>
    </div>
  );
}
