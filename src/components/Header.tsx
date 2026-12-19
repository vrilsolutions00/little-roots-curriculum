const links = [
  { href: '#curriculum', label: 'Curriculum' },
  { href: '#print', label: 'QR sheets' },
  { href: '#homeroom', label: 'Homeroom' },
  { href: '#parents', label: 'Parents' },
]

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-[#f7f7f5]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-2xl bg-emerald text-sm text-white">LR</span>
          <span className="leading-tight">
            <span className="block font-display text-[17px] text-ink">Little Roots</span>
            <span className="block text-[12px] tracking-wide text-muted">Academy · Ages 2–6</span>
          </span>
        </a>
        <nav className="hidden items-center gap-6 text-[14px] text-muted md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-emerald">
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#curriculum"
          className="rounded-full bg-emerald px-4 py-2 text-[13px] font-medium text-white shadow-[var(--shadow-lift)]"
        >
          Explore weeks
        </a>
      </div>
    </header>
  )
}
