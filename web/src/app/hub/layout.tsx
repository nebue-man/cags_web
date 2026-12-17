import { HubShell } from "@/components/hub-shell";

export default function HubLayout({ children }: LayoutProps<"/hub">) {
  return <HubShell>{children}</HubShell>;
}
