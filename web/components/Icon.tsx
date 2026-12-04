import type { Icon as IconName } from "@/lib/content";

const PATHS: Record<IconName, React.ReactNode> = {
  shoe: (<><path d="M8 44V28c0-4 2-6 6-6 2 6 8 8 14 8 8 3 18 4 24 7 4 2 6 5 6 7z" /><path d="M8 44h50v4a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2zM22 29l3-4M29 31l3-4" /></>),
  screen: (<><rect x="8" y="12" width="48" height="34" rx="3" /><path d="M8 20h48M18 38l8-8 6 5 12-11M24 54h16M32 46v8" /></>),
  bottle: (<><path d="M26 6h12v8H26zM24 14h16v8l4 6v26a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4V28l4-6z" /><path d="M20 36h24" /></>),
  ring: (<><circle cx="32" cy="38" r="16" /><path d="M26 22l6-10 6 10M24 22h16" /></>),
  plus: (<><circle cx="32" cy="32" r="22" /><path d="M32 22v20M22 32h20" /></>),
};

export function Icon({ name, width = 1.6 }: { name: IconName; width?: number }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" strokeWidth={width} aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}

export const E_PATH = "M10 10H92L84.35 28H30V41H79.9L72.2 59H30V72H65.6L58 90H10Z";
