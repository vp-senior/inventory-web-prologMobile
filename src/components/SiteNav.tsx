const links = [
  { href: "#overview", label: "Overview" },
  { href: "#normalization", label: "Normalization" },
  { href: "#releases", label: "Releases" },
  { href: "#architecture", label: "Architecture" },
];

export function SiteNav() {
  return (
    <nav aria-label="Sections" className="sticky top-0 z-20 border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
      <ul className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-6 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="block whitespace-nowrap border-b-2 border-transparent px-3 py-3 text-zinc-600 hover:border-blue-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
