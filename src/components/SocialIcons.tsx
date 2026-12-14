type P = { className?: string };

export function InstagramIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15 3.5h-2a4 4 0 0 0-4 4V10H7v3.5h2V21h3.5v-7.5H15l.5-3.5h-3V8a1 1 0 0 1 1-1H15z" />
    </svg>
  );
}

export function Monogram({ className = "" }: P) {
  return (
    <span aria-hidden className={`inline-grid h-9 w-9 place-items-center rounded-full border border-current font-display text-[0.7rem] font-bold tracking-[-0.02em] ${className}`}>
      KC
    </span>
  );
}
