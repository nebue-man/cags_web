import type { ReactNode } from "react";
import { GemLogo } from "./gem-logo";
import { LogoutButton } from "./logout-button";
import { NavLink, type NavItem } from "./nav-link";

/** Navy-sidebar shell shared by the admin and staff panels. */
export function PanelShell({
  panelName,
  nav,
  footer,
  children,
}: {
  panelName: string;
  nav: NavItem[];
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-wrap bg-page text-navy">
      <nav
        aria-label={panelName}
        className="flex flex-[1_1_232px] flex-col gap-1 bg-navy px-4 py-6 md:sticky md:top-0 md:h-screen md:max-w-[280px] md:overflow-y-auto"
      >
        <div className="flex items-center gap-2.5 px-2 pb-[22px] text-white">
          <GemLogo />
          <div>
            <div className="font-bold">CAGS</div>
            <div className="text-xs text-mist">{panelName}</div>
          </div>
        </div>
        {nav.map((item) => (
          <NavLink key={item.href} item={item} dark />
        ))}
        <LogoutButton
          to="/staff/login"
          className="flex h-11 cursor-pointer items-center rounded-xl border-none bg-transparent px-3.5 text-left text-sm font-medium text-mist hover:text-white"
        />
        {footer && (
          <div className="mt-auto rounded-xl bg-navy-2 p-3 text-xs leading-normal text-mist">{footer}</div>
        )}
      </nav>
      <main className="flex min-w-0 flex-[999_1_560px] flex-col gap-[22px] p-8">{children}</main>
    </div>
  );
}
