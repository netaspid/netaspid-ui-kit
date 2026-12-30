import type { CSSProperties } from 'react'
/** Props for Avatar. */
export interface AvatarProps {
  /** Full name used for the accessible label and fallback initials. */
  name: string
  /** Fallback initials for the avatar. */
  initials?: string
  /** Image URL. */
  src?: string
  /** Avatar background color. */
  color?: string
  /** Called when the avatar is activated. */
  onClick?: () => void
}

/** Display a profile image or initials. */
export function Avatar({ name, initials, src, color, onClick }: AvatarProps) {
  const text = initials ?? name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase()
  const content = src ? <img src={src} alt="" /> : text
  const style = { '--ns-avatar-color': color } as CSSProperties
  return onClick
    ? <button type="button" className="ns-avatar" style={style} aria-label={name} onClick={onClick}>{content}</button>
    : <span className="ns-avatar" style={style} aria-label={name} role="img">{content}</span>
}
