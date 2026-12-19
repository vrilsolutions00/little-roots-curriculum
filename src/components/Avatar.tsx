import { avatarSrc } from '../lib/assets'
import type { AvatarFile } from '../data/types'

type AvatarProps = {
  file: AvatarFile
  alt: string
  size?: number
  ring?: string
  className?: string
}

export function Avatar({ file, alt, size, ring, className = '' }: AvatarProps) {
  return (
    <img
      src={avatarSrc(file)}
      alt={alt}
      width={size}
      height={size}
      className={`max-w-none shrink-0 rounded-full object-cover object-top ${className}`}
      style={{
        ...(size ? { width: size, height: size } : {}),
        ...(ring ? { boxShadow: `0 0 0 3px ${ring}` } : {}),
      }}
    />
  )
}
