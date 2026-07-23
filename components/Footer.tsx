import { navLinks, profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-foreground/10 bg-forest-950 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center text-sm text-foreground/60 sm:flex-row sm:justify-between sm:text-left">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with curiosity, in
          Liwa, Oman.
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition hover:text-gold-300">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
