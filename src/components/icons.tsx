import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 9v1" />
      <path d="M12 14v1" />
      <path d="m14.6 10.5-.87.5" />
      <path d="m10.27 13-.87.5" />
      <path d="m14.6 13.5-.87-.5" />
      <path d="m10.27 11-.87-.5" />
    </svg>
  );
}
