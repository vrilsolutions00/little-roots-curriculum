import { avatarSrc } from '../lib/assets'
import type { AvatarFile } from '../data/types'

type AvatarProps = {
  file: AvatarFile
  alt: string
  size?: number
  className?: string
}

export function Avatar({ file, alt, size, className = '' }: AvatarProps) {
  return (
    <img
      src={avatarSrc(file)}
      alt={alt}
      width={size}
      height={size}
      className={`max-w-none shrink-0 rounded-full object-cover object-top ${className}`}
      style={size ? { width: size, height: size } : undefined}
    />
  )
}
