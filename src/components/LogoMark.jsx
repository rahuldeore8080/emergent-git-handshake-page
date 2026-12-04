export const LogoMark = ({ size = 26 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
    data-testid="brand-logo-mark"
  >
    <path
      d="M9 22V12c0-1.7 1.3-3 3-3h4"
      stroke="#F3F4F6"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M23 10v10c0 1.7-1.3 3-3 3h-4"
      stroke="#00FF80"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <circle cx="9" cy="24.5" r="2.4" fill="#00FF80" />
    <circle cx="23" cy="7.5" r="2.4" fill="#F3F4F6" />
  </svg>
);

export default LogoMark;
