interface IconProps {
  size?: number;
}

const commonProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function PersonIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} {...commonProps}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4.5 20c0-4.14 3.36-7.5 7.5-7.5s7.5 3.36 7.5 7.5" />
    </svg>
  );
}

export function SwapIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} {...commonProps}>
      <path d="M4 7.5h14" />
      <path d="M15 4.5l3 3-3 3" />
      <path d="M20 16.5H6" />
      <path d="M9 13.5l-3 3 3 3" />
    </svg>
  );
}

export function ChartIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} {...commonProps}>
      <path d="M4 20h16" />
      <rect x="5.5" y="12.5" width="3" height="7.5" rx="1" />
      <rect x="10.5" y="7" width="3" height="13" rx="1" />
      <rect x="15.5" y="10" width="3" height="10" rx="1" />
    </svg>
  );
}

export function PlusIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} {...commonProps}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  );
}

export function TrashIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} {...commonProps}>
      <path d="M4.5 7h15" />
      <path d="M9 7V4.5h6V7" />
      <path d="M6.5 7l0.8 12.5a1 1 0 0 0 1 .95h7.4a1 1 0 0 0 1-.95L17.5 7" />
      <path d="M10.2 11v5.5" />
      <path d="M13.8 11v5.5" />
    </svg>
  );
}

export function ArrowUpIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} {...commonProps}>
      <path d="M12 19V5" />
      <path d="M6.5 10.5L12 5l5.5 5.5" />
    </svg>
  );
}

export function ArrowDownIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} {...commonProps}>
      <path d="M12 5v14" />
      <path d="M17.5 13.5L12 19l-5.5-5.5" />
    </svg>
  );
}

export function AlertTriangleIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} {...commonProps}>
      <path d="M12 3.5L21.5 20h-19z" />
      <path d="M12 9.5v4.2" />
      <path d="M12 17a.6.6 0 1 0 0-1.2.6.6 0 0 0 0 1.2z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function CheckCircleIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} {...commonProps}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.2 12.3l2.6 2.6 5-5.8" />
    </svg>
  );
}

export function InfoIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} {...commonProps}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5.3" />
      <path d="M12 7.7a.6.6 0 1 0 0 1.2.6.6 0 0 0 0-1.2z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function InboxIcon({ size = 32 }: IconProps) {
  return (
    <svg width={size} height={size} {...commonProps}>
      <path d="M4.5 12L6.5 5h11l2 7" />
      <path d="M4.5 12v6.5h15V12" />
      <path d="M4.5 12h4.7a2.8 2.8 0 0 0 5.6 0h4.7" />
    </svg>
  );
}

export function BookIcon({ size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} {...commonProps}>
      <path d="M12 5.5c-1.4-1-3.6-1.5-6-1.5A2 2 0 0 0 4 6v12a2 2 0 0 1 2-2c2 0 4.3.5 6 1.5" />
      <path d="M12 5.5c1.4-1 3.6-1.5 6-1.5a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2c-2 0-4.3.5-6 1.5" />
      <path d="M12 5.5v13.5" />
    </svg>
  );
}
