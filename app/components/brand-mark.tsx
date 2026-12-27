export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 3 29 12 20 21 11 12 20 3Z"
        stroke="currentColor"
        strokeWidth="2.4"
      />
      <path
        d="m11 13 8 8-8 8-8-8 8-8ZM29 13l8 8-8 8-8-8 8-8ZM20 22l9 9-9 9-9-9 9-9Z"
        stroke="currentColor"
        strokeWidth="2.4"
      />
      <path d="M20 12v18M11 21h18" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
