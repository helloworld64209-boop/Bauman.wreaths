export function BotanicalSprig({ className = 'w-12 h-12 text-[#234232]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 54V14"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M32 18L24 10M32 18L40 10"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M32 26L19 18M32 26L45 18"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M32 35L16 27M32 35L48 27"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M32 44L19 37M32 44L45 37"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="24" cy="24" r="1.75" fill="currentColor" fillOpacity="0.65" />
      <circle cx="41" cy="31" r="1.75" fill="currentColor" fillOpacity="0.65" />
      <circle cx="25" cy="41" r="1.5" fill="currentColor" fillOpacity="0.5" />
    </svg>
  );
}
