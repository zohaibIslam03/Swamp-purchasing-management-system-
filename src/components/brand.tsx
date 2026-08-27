export function GatorMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Swamp Purchasing logo">
      <circle cx="24" cy="24" r="23" fill="currentColor" opacity="0.14" />
      <path
        d="M6 30c5 0 7-3 12-3s6 3 11 3 5-2 9-2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M9 27c2.5-1.6 5-4.4 8.5-4.4 2.6 0 3.6 1.4 6.1 1.4 3.6 0 5.4-3.6 9.4-3.6 3.4 0 5.3 2.1 7.6 3.2-1.1 2.3-3.6 3.6-6.6 3.6-2.9 0-4.1-1-6.4-1-3 0-4.6 2.2-8.6 2.2-4 0-7-.3-10-1.4Z"
        fill="currentColor"
      />
      <circle cx="30.5" cy="22.4" r="1.5" fill="currentColor" opacity="0.35" />
      <path
        d="M13 21.5c1.2-1.1 2.4-1.6 3.7-1.7M20 20.6c1.1-1 2.1-1.5 3.3-1.6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}
