import { cn } from "@/lib/utils";

type IconProps = {
  className?: string;
  size?: number;
};

export function InstagramIcon({ className, size = 18 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(className)}
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function VimeoIcon({ className, size = 18 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn(className)}
      aria-hidden
    >
      <path d="M21.6 8.3c-.1 2.4-1.8 5.7-5.1 9.8-3.4 4.3-6.3 6.4-8.7 6.4-1.5 0-2.7-1.4-3.7-4.1L2.3 14c.7 0 1.4-.1 2-.4.7-.3 1.2-.5 1.5-.5 1.1 0 2.2 1.3 3.2 3.8 1.3-4.4 2.8-8.5 4.4-12.2.5-1.1 1.1-1.7 1.9-1.7.5 0 1.2.3 2.1 1 .8.6 1.4 1.1 1.7 1.5.5.6.8 1.3.9 2.1.1.6.2 1.1.2 1.4l.4-.1z" />
    </svg>
  );
}

export function LinkedInIcon({ className, size = 18 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn(className)}
      aria-hidden
    >
      <path d="M6.9 8.8H3.6V20h3.3V8.8zM5.2 4C4 4 3.1 4.9 3.1 6s.9 2 2.1 2S7.4 7.1 7.4 6 6.5 4 5.2 4zM20.9 13.3c0-3.1-1.7-4.5-3.9-4.5-1.8 0-2.6 1-3.1 1.7V8.8h-3.3c0 .9 0 11.2 0 11.2h3.3v-6.3c0-.3 0-.7.1-1 .3-.7.9-1.5 2-1.5 1.4 0 2 1.1 2 2.7V20h3.3v-6.7z" />
    </svg>
  );
}