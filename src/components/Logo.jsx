export function LogoMark({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#070908" />
      <rect x="4" y="4" width="56" height="56" rx="14" fill="#101412" stroke="#c8f542" strokeWidth="2" />
      <path d="M26 20.5v23l18-11.5L26 20.5z" fill="#c8f542" />
      <circle cx="48" cy="16" r="4" fill="#6ee7c5" />
    </svg>
  );
}

export function Brand({ className = '' }) {
  return (
    <span className={`cf-brand-text vc-brand-text ${className}`}>
      Viral<span>Clip</span>
    </span>
  );
}
