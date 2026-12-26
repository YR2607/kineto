import { siteConfig } from "@/config/site";

export default function Brand() {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap text-xl font-semibold tracking-[-0.055em] sm:text-2xl">
      <svg viewBox="0 0 24 24" className="size-7 sm:size-9" aria-hidden="true">
        <path
          d="M3 21V3 M3 16C10 15 16 10 18 3 M10 13Q13 20 21 21"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="10" cy="5" r="2.5" fill="currentColor" />
      </svg>
      {siteConfig.name}
    </span>
  );
}
