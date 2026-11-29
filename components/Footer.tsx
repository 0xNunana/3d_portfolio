import Link from "next/link";
import { site } from "@/lib/content";

const links = [
  { label: "Email", href: `mailto:${site.email}` },
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
  { label: "Google Scholar", href: site.scholar },
  { label: "CV (PDF)", href: site.cv },
];

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-5 py-14 sm:px-8 md:grid-cols-12 lg:px-12">
        <div className="md:col-span-6">
          <p className="text-2xl font-medium tracking-[-0.03em]">{site.name}</p>
          <p className="mt-2 max-w-sm text-sm text-muted">
            Software engineer working on applied AI, computer vision and efficient machine learning. Based in {site.location}.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm md:col-span-4">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="text-muted transition-colors hover:text-paper"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-col justify-between gap-4 md:col-span-2 md:items-end">
          <Link href="#main" className="label hover:text-paper">Back to top ↑</Link>
          <p className="label">© {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
}
