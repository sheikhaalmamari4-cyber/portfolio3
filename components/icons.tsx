import type { ReactNode } from "react";

export type IconName =
  | "network"
  | "database"
  | "code"
  | "sparkles"
  | "award"
  | "shield"
  | "users";

const paths: Record<IconName, ReactNode> = {
  network: (
    <>
      <circle cx="12" cy="5" r="2.2" />
      <circle cx="5" cy="19" r="2.2" />
      <circle cx="19" cy="19" r="2.2" />
      <path d="M12 7.2V13m0 0L6.4 17.2M12 13l5.6 4.2" strokeLinecap="round" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
      <path d="M5 5.5V18.5C5 19.88 8.13 21 12 21C15.87 21 19 19.88 19 18.5V5.5" strokeLinecap="round" />
      <path d="M5 12C5 13.38 8.13 14.5 12 14.5C15.87 14.5 19 13.38 19 12" strokeLinecap="round" />
    </>
  ),
  code: (
    <path
      d="M8.5 7.5 3.5 12l5 4.5M15.5 7.5l5 4.5-5 4.5M13.5 5l-3 14"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  sparkles: (
    <path
      d="M12 3l1.6 4.9L18.5 9.5l-4.9 1.6L12 16l-1.6-4.9L5.5 9.5l4.9-1.6L12 3ZM19 15l.8 2.3 2.2.8-2.2.8L19 21l-.8-2.1-2.2-.8 2.2-.8L19 15ZM5 15l.7 1.9 1.9.7-1.9.7L5 20l-.7-1.7-1.9-.7 1.9-.7L5 15Z"
      strokeLinejoin="round"
    />
  ),
  award: (
    <>
      <circle cx="12" cy="8.5" r="5.2" />
      <path d="M8.2 12.8 6.5 21l5.5-3 5.5 3-1.7-8.2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  shield: (
    <path
      d="M12 3l7 3v5.2c0 4.6-3 8.5-7 9.8-4-1.3-7-5.2-7-9.8V6l7-3Z M9 12l2 2 4-4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  users: (
    <>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 20c.7-3.4 3-5.2 5.5-5.2s4.8 1.8 5.5 5.2" strokeLinecap="round" />
      <circle cx="17" cy="9.5" r="2.4" />
      <path d="M15.8 14.6c2.2.2 4 1.9 4.7 5.4" strokeLinecap="round" />
    </>
  ),
};

export function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
