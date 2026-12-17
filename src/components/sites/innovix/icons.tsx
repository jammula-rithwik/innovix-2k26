import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 18, ...props }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props,
  };
}

export function HomeIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3.5 10.5 12 3.5l8.5 7" />
      <path d="M5.5 9.5V20h13V9.5" />
      <path d="M9.75 20v-5.5h4.5V20" />
    </svg>
  );
}

export function InfoIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v6" />
      <path d="M12 7.6h.01" />
    </svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.8l2.2 4.7 5.1.7-3.7 3.6.9 5.1L12 15.6 7.5 17.9l.9-5.1-3.7-3.6 5.1-.7z" />
    </svg>
  );
}

export function ImageIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <circle cx="9" cy="10" r="1.6" />
      <path d="M4.5 16.5 9.5 12l4 3.5 2.5-2 3.5 3" />
    </svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="5.5" width="17" height="15" rx="2.5" />
      <path d="M3.5 10.2h17" />
      <path d="M8 3.5v4M16 3.5v4" />
      <path d="M7.5 14h2M11 14h2M14.5 14h2M7.5 17.3h2M11 17.3h2" />
    </svg>
  );
}

export function UsersIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="9.2" cy="8.6" r="3.1" />
      <path d="M3.6 19.4c.6-3 2.9-4.7 5.6-4.7s5 1.7 5.6 4.7" />
      <path d="M15.6 6.2a3 3 0 0 1 0 5.6" />
      <path d="M17.2 14.9c2 .5 3.4 2.1 3.8 4.5" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.2" y="5.6" width="17.6" height="12.8" rx="2.4" />
      <path d="m4.5 7.6 7.5 5.6 7.5-5.6" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="4" y="4" width="16" height="16" rx="4.6" />
      <circle cx="12" cy="12" r="3.4" />
      <path d="M16.9 7.1h.01" />
    </svg>
  );
}

export function YoutubeIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="2.8" y="6.2" width="18.4" height="11.6" rx="3.4" />
      <path d="m10.4 9.6 4.6 2.4-4.6 2.4z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LinkedinIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.6" y="3.6" width="16.8" height="16.8" rx="3" />
      <path d="M8 10.4V17" />
      <path d="M8 7.6h.01" />
      <path d="M12 17v-3.6a2.2 2.2 0 0 1 4.4 0V17" />
      <path d="M12 10.4V17" />
    </svg>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.6" y="3.6" width="16.8" height="16.8" rx="3" />
      <path d="M14.6 8.2h-1.4a1.8 1.8 0 0 0-1.8 1.8v9" />
      <path d="M9.8 12.2h4.2" />
    </svg>
  );
}

export function CompassIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="10" />
      <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
    </svg>
  );
}

export function GlobeIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M3.6 12h16.8" />
      <path d="M12 3.4c2.4 2.3 3.6 5.2 3.6 8.6s-1.2 6.3-3.6 8.6c-2.4-2.3-3.6-5.2-3.6-8.6s1.2-6.3 3.6-8.6z" />
    </svg>
  );
}

export function ExpandIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M8.5 3.8h-4.7v4.7" />
      <path d="M15.5 3.8h4.7v4.7" />
      <path d="M20.2 15.5v4.7h-4.7" />
      <path d="M3.8 15.5v4.7h4.7" />
      <path d="m3.8 8.5 4.9-4.9M20.2 8.5l-4.9-4.9M20.2 15.5l-4.9 4.9M3.8 15.5l4.9 4.9" />
    </svg>
  );
}

export function ArrowIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4.5 12h15" />
      <path d="m13.6 6.2 5.9 5.8-5.9 5.8" />
    </svg>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M19.5 12h-15" />
      <path d="M10.4 6.2 4.5 12l5.9 5.8" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return <ArrowIcon {...props} />;
}

export function SparkleIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 2.8c.7 4.6 1.9 6.4 6.2 7.2-4.3.8-5.5 2.6-6.2 7.2-.7-4.6-1.9-6.4-6.2-7.2 4.3-.8 5.5-2.6 6.2-7.2z" />
      <path d="M18.4 16.4c.3 1.9.8 2.6 2.5 2.9-1.7.3-2.2 1-2.5 2.9-.3-1.9-.8-2.6-2.5-2.9 1.7-.3 2.2-1 2.5-2.9z" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 21c4.2-4.6 6.2-7.6 6.2-10.2a6.2 6.2 0 1 0-12.4 0C5.8 13.4 7.8 16.4 12 21z" />
      <circle cx="12" cy="10.4" r="2.2" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M7.4 3.8 9.6 8l-1.8 1.6a13.4 13.4 0 0 0 6.6 6.6L16 14.4l4.2 2.2v2.6c0 .9-.8 1.6-1.7 1.5C10 20 4 14 3.3 5.5c-.1-.9.6-1.7 1.5-1.7z" />
    </svg>
  );
}

export function SendIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M21 3 3.6 10.4l6.5 2.3 2.3 6.5L21 3z" />
      <path d="m10.1 12.7 4.5-4.5" />
    </svg>
  );
}

export function UserIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="8.4" r="3.4" />
      <path d="M5 20c.7-3.4 3.4-5.3 7-5.3s6.3 1.9 7 5.3" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m6 9.5 6 6 6-6" />
    </svg>
  );
}

export function MouseIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="7" y="2.8" width="10" height="16" rx="5" />
      <path d="M12 6v3.4" />
      <path d="M10 21h4" />
    </svg>
  );
}

export function MoveIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3v18M3 12h18" />
      <path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3" />
    </svg>
  );
}

export const RAIL_ICONS = {
  home: HomeIcon,
  info: InfoIcon,
  star: StarIcon,
  calendar: CalendarIcon,
  image: ImageIcon,
  users: UsersIcon,
  mail: MailIcon,
  instagram: InstagramIcon,
  youtube: YoutubeIcon,
  linkedin: LinkedinIcon,
  facebook: FacebookIcon,
  globe: GlobeIcon,
} as const;
