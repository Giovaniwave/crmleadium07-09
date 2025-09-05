import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="M6.34 17.66 5 19" />
      <path d="M19.05 4.95 17.66 6.34" />
      <path d="m12 2 1.9 4.8-4.8 1.9L4.3 4.8z" />
      <path d="m12 12 4.8 1.9-1.9 4.8-4.8-1.9z" />
      <path d="M12 22v-2" />
      <path d="m5 5 1.41-1.41" />
      <path d="M19 19-1.41-1.41" />
    </svg>
  );
}
