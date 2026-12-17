import { signOut } from "@/lib/auth/actions";

/** Posts to the sign-out action. A form, not a link, so prefetching can't log anyone out. */
export function LogoutButton({ to, className }: { to: "/login" | "/staff/login"; className?: string }) {
  return (
    <form action={signOut} className="contents">
      <input type="hidden" name="to" value={to} />
      <button type="submit" className={className}>
        Log out
      </button>
    </form>
  );
}
