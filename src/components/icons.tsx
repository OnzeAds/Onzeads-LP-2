type IconProps = { className?: string; size?: number };

const base = (className = "", size = 18) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className,
  "aria-hidden": true,
});

export function ArrowUpRight({ className, size }: IconProps) {
  return <svg {...base(className, size)}><path d="M7 17 17 7M7 7h10v10" /></svg>;
}

export function ArrowRight({ className, size }: IconProps) {
  return <svg {...base(className, size)}><path d="M4 12h16m-6-6 6 6-6 6" /></svg>;
}

export function ArrowDown({ className, size }: IconProps) {
  return <svg {...base(className, size)}><path d="M12 4v16m6-6-6 6-6-6" /></svg>;
}

export function MenuIcon({ className, size }: IconProps) {
  return <svg {...base(className, size)}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
}

export function CloseIcon({ className, size }: IconProps) {
  return <svg {...base(className, size)}><path d="m6 6 12 12M18 6 6 18" /></svg>;
}

export function PlusIcon({ className, size }: IconProps) {
  return <svg {...base(className, size)}><path d="M12 5v14M5 12h14" /></svg>;
}

export function CheckIcon({ className, size }: IconProps) {
  return <svg {...base(className, size)}><path d="m5 12 4 4L19 6" /></svg>;
}

export function CircleDot({ className, size }: IconProps) {
  return <svg {...base(className, size)}><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" /></svg>;
}

export function SignalIcon({ className, size }: IconProps) {
  return <svg {...base(className, size)}><path d="M5 19v-2M9 19v-5M13 19v-8M17 19V8M21 19V5" /></svg>;
}

export function TargetIcon({ className, size }: IconProps) {
  return <svg {...base(className, size)}><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><path d="M12 2v2M22 12h-2M12 22v-2M2 12h2" /></svg>;
}

export function ScanIcon({ className, size }: IconProps) {
  return <svg {...base(className, size)}><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" /><path d="M8 12h8M12 8v8" /></svg>;
}

export function UserIcon({ className, size }: IconProps) {
  return (
    <svg {...base(className, size)}>
      <circle cx="12" cy="8" r="4" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </svg>
  );
}

export function MailIcon({ className, size }: IconProps) {
  return (
    <svg {...base(className, size)}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function BuildingIcon({ className, size }: IconProps) {
  return (
    <svg {...base(className, size)}>
      <path d="M4 21V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v16M16 11h3a1 1 0 0 1 1 1v9M2 21h20M8 8h2M8 12h2M8 16h2M12 8h1M12 12h1" />
    </svg>
  );
}

export function TagIcon({ className, size }: IconProps) {
  return (
    <svg {...base(className, size)}>
      <path d="M12 3H5a2 2 0 0 0-2 2v7l8.5 8.5a2.1 2.1 0 0 0 3 0l6-6a2.1 2.1 0 0 0 0-3L12 3Z" />
      <circle cx="7.5" cy="7.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ShieldIcon({ className, size }: IconProps) {
  return (
    <svg {...base(className, size)}>
      <path d="M12 3 5 6v5c0 4.8 3 8.5 7 10 4-1.5 7-5.2 7-10V6l-7-3Z" />
      <path d="m9.5 12 1.8 1.8L15 10" />
    </svg>
  );
}

export function AlertIcon({ className, size }: IconProps) {
  return (
    <svg {...base(className, size)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v4.5M12 16h.01" />
    </svg>
  );
}

export function PhoneIcon({ className, size }: IconProps) {
  return (
    <svg {...base(className, size)}>
      <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

export function WhatsAppIcon({ className, size = 18 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.5 14.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35ZM12.04 2C6.56 2 2.1 6.45 2.1 11.93c0 1.75.46 3.47 1.33 4.98L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.47 0 9.93-4.45 9.93-9.93 0-2.65-1.03-5.14-2.9-7.01A9.83 9.83 0 0 0 12.04 2Zm0 18.13h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.36c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.21-8.23 8.21Z" />
    </svg>
  );
}

export function InstagramIcon({ className, size }: IconProps) {
  return (
    <svg {...base(className, size)}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
