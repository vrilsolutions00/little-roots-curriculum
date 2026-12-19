import { useEffect, useState } from 'react'
import QRCode from 'qrcode'

type QrMarkProps = {
  value: string
  size?: number
  className?: string
}

export function QrMark({ value, size = 88, className = '' }: QrMarkProps) {
  const [src, setSrc] = useState('')

  useEffect(() => {
    let cancelled = false
    QRCode.toDataURL(value, {
      width: size * 2,
      margin: 1,
      color: { dark: '#14532D', light: '#FFFDF8' },
    }).then((url) => {
      if (!cancelled) setSrc(url)
    })
    return () => {
      cancelled = true
    }
  }, [size, value])

  if (!src) {
    return <div className={`bg-[#f3efe6] ${className}`} style={{ width: size, height: size }} />
  }

  return <img src={src} alt="" width={size} height={size} className={className} />
}
