export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span className={`brand-symbol ${className}`}>
      <img src="/assets/brand/logo-icon.svg" alt="" aria-hidden="true" />
    </span>
  );
}
