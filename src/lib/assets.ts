export function asset(path: string): string {
  const clean = path.replace(/^\//, '')
  return `${import.meta.env.BASE_URL}${clean}`
}

export function avatarSrc(file: string): string {
  return asset(`avatars/${file}`)
}
