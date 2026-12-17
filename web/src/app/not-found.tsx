import Link from "next/link";
import { buttonClass } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-page p-8 text-center text-navy">
      <div className="text-xs font-bold tracking-[0.12em] text-primary">404</div>
      <h1 className="m-0 font-serif text-5xl font-normal">Page not found</h1>
      <p className="m-0 max-w-md text-[15px] text-muted">
        This page doesn&apos;t exist, or the record it points to has been removed.
      </p>
      <div className="flex flex-wrap justify-center gap-2.5">
        <Link href="/" className={buttonClass("primary")}>
          Back to website
        </Link>
        <Link href="/hub" className={buttonClass("secondary", "md", "font-semibold")}>
          CAGS Hub
        </Link>
      </div>
    </main>
  );
}
