export default function LogoMark({
  className = "h-10 w-10",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="2" y="2" width="60" height="60" rx="18" className="stroke-current" strokeWidth="2.5" />
      <circle cx="18" cy="32" r="8.5" className="stroke-current" strokeWidth="2.8" />
      <circle cx="46" cy="32" r="8.5" className="stroke-current" strokeWidth="2.8" />
      <path d="M26 24L38 40" className="stroke-current" strokeWidth="3" strokeLinecap="round" />
      <path d="M38 24L26 40" className="stroke-current" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
