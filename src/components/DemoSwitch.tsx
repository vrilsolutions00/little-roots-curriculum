type DemoSwitchProps = {
  href: string
  label: string
  floating?: boolean
}

export function DemoSwitch({ href, label, floating = false }: DemoSwitchProps) {
  return (
    <a
      href={href}
      className={
        floating
          ? 'fixed right-4 bottom-4 z-40 rounded-full bg-white/90 px-3 py-1.5 text-[11px] text-muted shadow-[var(--shadow-soft)] backdrop-blur-sm transition hover:text-emerald'
          : 'text-[12px] text-muted transition hover:text-emerald'
      }
    >
      {label}
    </a>
  )
}
