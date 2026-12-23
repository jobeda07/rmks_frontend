"use client";

type ProjectIconKey =
  | "bank"
  | "youth"
  | "microfinance"
  | "school"
  | "medical"
  | "realestate"
  | "default";

function resolveProjectIconKey(label: string): ProjectIconKey {
  const lower = label.toLowerCase();
  if (lower.includes("bank") || lower.includes("ব্যাংক")) return "bank";
  if (lower.includes("youth") || lower.includes("যুব")) return "youth";
  if (lower.includes("microfinance") || lower.includes("ক্ষুদ্র")) return "microfinance";
  if (lower.includes("school") || lower.includes("স্কুল")) return "school";
  if (lower.includes("medical") || lower.includes("মেডিকেল")) return "medical";
  if (
    lower.includes("apartment") ||
    lower.includes("real estate") ||
    lower.includes("অ্যাপার্টমেন্ট")
  ) {
    return "realestate";
  }
  return "default";
}

interface ProjectMenuIconProps {
  label: string;
  className?: string;
}

export function ProjectMenuIcon({
  label,
  className = "w-5 h-5",
}: ProjectMenuIconProps) {
  const key = resolveProjectIconKey(label);

  switch (key) {
    case "bank":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M3 9.5L12 4l9 5.5H3Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M5.5 18.5v-6M9.5 18.5v-6M14.5 18.5v-6M18.5 18.5v-6"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M3 20.5h18"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="12" cy="7.25" r="1.35" fill="#D5A52E" />
        </svg>
      );

    case "youth":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M4 17l5.2-5.2 3.3 3.3L20 7.5"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.5 7.5H20V12"
            stroke="#D5A52E"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="6.5"
            cy="8"
            r="2.25"
            stroke="currentColor"
            strokeWidth="1.65"
          />
          <path
            d="M3.5 20.5h17"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeOpacity="0.45"
          />
        </svg>
      );

    case "microfinance":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <ellipse
            cx="9.5"
            cy="14.5"
            rx="5.5"
            ry="2.25"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M4 14.5v3.25c0 1.24 2.46 2.25 5.5 2.25s5.5-1.01 5.5-2.25V14.5"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M15.5 11.5c2.76 0 5-2.01 5-4.5-2.76 0-5 2.01-5 4.5Z"
            fill="#D5A52E"
          />
          <path
            d="M15.5 11.5V19"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M9.5 6.25c0 2.1 1.7 3.8 3.8 3.8 0-2.1-1.7-3.8-3.8-3.8Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "school":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M12 6.5c-2.3-1.4-5.2-1.8-8-1.2v12.5c2.8-.6 5.7-.2 8 1.2 2.3-1.4 5.2-1.8 8-1.2V5.3c-2.8-.6-5.7-.2-8 1.2Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M12 6.5V19"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M12 2.5l1.1 2-1.1 1-1.1-1 1.1-2Z"
            fill="#D5A52E"
          />
        </svg>
      );

    case "medical":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M12 3.5l7 2.8v5.4c0 4.55-3.02 7.95-7 9.3-3.98-1.35-7-4.75-7-9.3V6.3l7-2.8Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M12 8.75v5.5M9.25 11.5h5.5"
            stroke="#D5A52E"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );

    case "realestate":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M4 20V8.5L10.5 4l6.5 4.5V20"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M17 11.5h3.5V20H3"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="8" y="9" width="2.2" height="2.2" rx="0.5" fill="#D5A52E" />
          <rect x="11.8" y="9" width="2.2" height="2.2" rx="0.5" fill="#D5A52E" />
          <path
            d="M9.5 20v-4.5h3V20"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
        </svg>
      );

    default:
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <rect
            x="4"
            y="4"
            width="7"
            height="7"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <rect
            x="13"
            y="4"
            width="7"
            height="7"
            rx="1.5"
            fill="#D5A52E"
          />
          <rect
            x="4"
            y="13"
            width="7"
            height="7"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <rect
            x="13"
            y="13"
            width="7"
            height="7"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.75"
          />
        </svg>
      );
  }
}
