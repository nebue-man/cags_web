import type { NavItem } from "@/components/nav-link";
import { PanelShell } from "@/components/panel-shell";

const nav: NavItem[] = [
  { href: "/admin", label: "Dashboard", prefix: false },
  { href: "/admin/approvals", label: "Approvals", badge: "6" },
  { href: "/admin/registrations", label: "Registrations", badge: "12" },
  { href: "/admin/payments", label: "Payments", badge: "5" },
  { href: "/admin/students", label: "Students" },
  { href: "/admin/content", label: "Courses & content" },
  { href: "/admin/practical-slots", label: "Practical slots" },
  { href: "/admin/assignments", label: "Assignments" },
  { href: "/admin/recordings", label: "Recordings" },
  { href: "/admin/installments", label: "Installment plans" },
  { href: "/admin/staff", label: "Staff accounts" },
  { href: "/admin/attendance", label: "Attendance" },
  { href: "/gate", label: "QR gate scanner" },
];

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <PanelShell
      panelName="Admin panel"
      nav={nav}
      footer={
        <>
          Signed in as <b className="text-white">Admin</b>.
        </>
      }
    >
      {children}
    </PanelShell>
  );
}
