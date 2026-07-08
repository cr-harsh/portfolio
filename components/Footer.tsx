import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-ink-border">
      <div className="section-shell flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="font-mono text-xs text-ink2-faint">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js &
          Tailwind.
        </p>
        <p className="font-mono text-xs text-ink2-faint">
          {profile.location} · {profile.email}
        </p>
      </div>
    </footer>
  );
}
