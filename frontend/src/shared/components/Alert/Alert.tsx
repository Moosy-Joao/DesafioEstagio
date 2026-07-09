import type { ReactNode } from "react";

import { AlertTriangleIcon, CheckCircleIcon, InfoIcon } from "../icons";
import styles from "./Alert.module.css";

type AlertVariant = "error" | "success" | "info";

interface AlertProps {
  variant: AlertVariant;
  children: ReactNode;
}

const ICONS: Record<AlertVariant, ReactNode> = {
  error: <AlertTriangleIcon />,
  success: <CheckCircleIcon />,
  info: <InfoIcon />,
};

export function Alert({ variant, children }: AlertProps) {
  return (
    <div className={`${styles.alert} ${styles[variant]}`} role="alert">
      <span className={styles.icon}>{ICONS[variant]}</span>
      <span>{children}</span>
    </div>
  );
}
