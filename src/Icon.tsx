import type { ComponentPropsWithRef } from 'react'
import type { IconName } from './iconNames'
import sprite from './assets/icons/sprite/ui-kit.svg?raw'

export type { IconName } from './iconNames'

export interface IconProps extends Omit<ComponentPropsWithRef<'svg'>, 'name' | 'children' | 'dangerouslySetInnerHTML'> {
  name: IconName
  size?: number
  label?: string
  contour?: 'round' | 'sharp'
}

// Only the bundled, validated paths can become SVG markup.
const paths = new Map(Array.from(sprite.matchAll(/<symbol [^>]*id="ui-([^"]+)">([\s\S]*?)<\/symbol>/g),
  ([, name, content]) => [name, content]))

export function Icon({ name, size = 24, label, contour, className = '', ...props }: IconProps) {
  const path = paths.get(name)
  if (!path) return null

  return (
    <svg
      {...props}
      className={`ns-icon ${className}`.trim()}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={!label}
      focusable="false"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={props.strokeWidth ?? (size <= 16 ? 'var(--ui-icon-strokeSmall, 1.8)' : 'var(--ui-icon-stroke, 1.7)')}
      strokeLinecap={contour === 'sharp' ? 'butt' : 'round'}
      strokeLinejoin={contour === 'sharp' ? 'miter' : 'round'}
      dangerouslySetInnerHTML={{ __html: path }}
    />
  )
}
