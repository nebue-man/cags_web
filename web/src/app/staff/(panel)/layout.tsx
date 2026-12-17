import type { NavItem } from "@/components/nav-link";
import { PanelShell } from "@/components/panel-shell";

const nav: NavItem[] = [
  { href: "/staff", label: "Dashboard", prefix: false },
  { href: "/gate", label: "QR gate scanner" },
  { href: "/staff/submit", label: "Submit for approval" },
  { href: "/staff/requests", label: "My requests", badge: "3" },
  { href: "/staff/login", label: "Log out" },
];

export default function StaffPanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <PanelShell
      panelName="Staff panel"
      nav={nav}
      footer={
        <>
          Signed in as <b className="text-white">Nimal · Lecturer</b>. Changes you make wait for admin approval.
        </>
      }
    >
      {children}
    </PanelShell>
  );
}
