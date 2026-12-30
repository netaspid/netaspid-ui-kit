import type { CSSProperties } from 'react'
export interface AvatarProps {
  name: string
  initials?: string
  src?: string
  color?: string
  onClick?: () => void
}

export function Avatar({ name, initials, src, color, onClick }: AvatarProps) {
  const text = initials ?? name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase()
  const content = src ? <img src={src} alt="" /> : text
  const style = { '--ns-avatar-color': color } as CSSProperties
  return onClick
    ? <button type="button" className="ns-avatar" style={style} aria-label={name} onClick={onClick}>{content}</button>
    : <span className="ns-avatar" style={style} aria-label={name} role="img">{content}</span>
}
