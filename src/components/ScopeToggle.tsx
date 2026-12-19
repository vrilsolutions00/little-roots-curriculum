import type { ScopePreset } from '../data/types'

type ScopeToggleProps = {
  scope: ScopePreset
  onChange: (scope: ScopePreset) => void
  compact?: boolean
}

export function ScopeToggle({ scope, onChange, compact = false }: ScopeToggleProps) {
  return (
    <div
      className={`grid grid-cols-2 rounded-full bg-canvas p-1 ${compact ? 'text-[11px]' : 'text-[13px]'}`}
      role="tablist"
      aria-label="Roster scope"
    >
      <button
        type="button"
        role="tab"
        aria-selected={scope === 'full-roster'}
        onClick={() => onChange('full-roster')}
        className={`rounded-full px-3 py-2 font-medium transition ${
          scope === 'full-roster' ? 'bg-white text-emerald shadow-[var(--shadow-soft)]' : 'text-muted'
        }`}
      >
        Full Roster
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={scope === 'my-classroom'}
        onClick={() => onChange('my-classroom')}
        className={`rounded-full px-3 py-2 font-medium transition ${
          scope === 'my-classroom' ? 'bg-white text-emerald shadow-[var(--shadow-soft)]' : 'text-muted'
        }`}
      >
        My Classroom
      </button>
    </div>
  )
}
