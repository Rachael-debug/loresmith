import { createContext, useContext, type ReactNode } from "react";
import { IconMenu2, IconSettings2 } from "@tabler/icons-react";
import { useTheme } from "../theme/theme";

const MobileNavigationContext = createContext<(() => void) | null>(null);

interface WorldNavProps {
  title: string;
  world?: string;
  children?: ReactNode;
}

export function WorldNavMobileNavigationProvider({
  onOpenNavigation,
  children,
}: {
  onOpenNavigation: () => void;
  children: ReactNode;
}) {
  return (
    <MobileNavigationContext.Provider value={onOpenNavigation}>
      {children}
    </MobileNavigationContext.Provider>
  );
}

export function MobileNavigationTrigger() {
  const onOpenNavigation = useContext(MobileNavigationContext);

  if (!onOpenNavigation) return null;

  return (
    <button
      type="button"
      onClick={onOpenNavigation}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-bg-surface text-text-primary md:hidden"
      aria-label="Open navigation"
    >
      <IconMenu2 size={18} aria-hidden="true" />
    </button>
  );
}

export default function WorldNav({ title, world, children }: WorldNavProps) {
  const { theme } = useTheme();

  return (
    <div className="">
      <div
        className={`flex items-center justify-between px-4 py-2 font-display border-b border-b-border  ${theme.classes.headerBar}`}
      >
        <div className="flex items-center gap-3">
          <MobileNavigationTrigger />
          <div>
            <p>{title}</p>
            <p className="text-xs italic font-body font-light text-text-secondary">
              {world}
            </p>
          </div>
        </div>
        <div>
          <div className="flex gap-2">
            {children}
            <button>
              <IconSettings2 size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
