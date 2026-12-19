import { useState } from 'react'
import { Avatar } from '../components/Avatar'
import type { Child } from '../data/types'

const accessories = [
  { id: 'sprout', label: 'Sprout clip', cost: 12 },
  { id: 'scarf', label: 'Garden scarf', cost: 18 },
  { id: 'halo', label: 'Sun hat', cost: 24 },
]

type MiniStudioProps = {
  child: Child
  onClose: () => void
  onPointsChange?: (points: number) => void
}

export function MiniStudio({ child, onClose, onPointsChange }: MiniStudioProps) {
  const [step, setStep] = useState<'snap' | 'mini' | 'shop'>('snap')
  const [points, setPoints] = useState(child.sproutPoints)
  const [owned, setOwned] = useState<string[]>([])

  function spend(cost: number, id: string) {
    const next = points - cost
    setOwned((current) => [...current, id])
    setPoints(next)
    onPointsChange?.(next)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#1c1917]/35 p-4 md:items-center">
      <div className="w-full max-w-md rounded-[28px] bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[12px] tracking-[0.16em] text-emerald uppercase">Morning Mini Studio</p>
            <h3 className="mt-1 font-display text-2xl">{child.firstName}</h3>
          </div>
          <button type="button" onClick={onClose} className="text-sm text-muted">
            Close
          </button>
        </div>

        {step === 'snap' ? (
          <div className="mt-6">
            <div className="grid h-48 place-items-center rounded-[24px] bg-[#1c1917] text-white">
              <div className="text-center">
                <div className="mx-auto h-16 w-16 rounded-full border border-white/40" />
                <p className="mt-3 text-sm text-white/80">Tablet camera ready</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setStep('mini')}
              className="mt-5 w-full rounded-full bg-emerald py-3 text-sm text-white"
            >
              Snap tablet photo
            </button>
          </div>
        ) : null}

        {step === 'mini' ? (
          <div className="mt-6 text-center">
            <Avatar file={child.avatar} alt={child.name} size={140} ring={child.ring} className="mx-auto" />
            <p className="mt-4 text-sm text-muted">Photo transformed into {child.firstName}’s 3D Mini.</p>
            <button
              type="button"
              onClick={() => setStep('shop')}
              className="mt-5 w-full rounded-full bg-emerald py-3 text-sm text-white"
            >
              Open Sprout Points shop
            </button>
          </div>
        ) : null}

        {step === 'shop' ? (
          <div className="mt-6">
            <div className="flex items-center justify-center gap-3">
              <Avatar file={child.avatar} alt={child.name} size={88} ring={child.ring} />
              <p className="text-sm text-emerald">{points} Sprout Points</p>
            </div>
            <ul className="mt-5 space-y-3">
              {accessories.map((item) => {
                const has = owned.includes(item.id)
                return (
                  <li key={item.id} className="flex items-center justify-between rounded-2xl bg-canvas px-4 py-3">
                    <span className="text-sm">{item.label}</span>
                    <button
                      type="button"
                      disabled={has || points < item.cost}
                      onClick={() => spend(item.cost, item.id)}
                      className="text-sm text-emerald disabled:text-muted"
                    >
                      {has ? 'Wearing' : `${item.cost} pts`}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  )
}
