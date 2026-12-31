import type { Profile } from './types'

export const styles = ['enterprise', 'minimal', 'material', 'soft', 'premium'] as const

export const themes = ['light', 'graphite', 'oled', 'paper'] as const

export const sizes = [12, 14, 16, 18, 20]

export const radii = [0, 4, 8, 12, 18, 24]

export const heights = [20, 24, 32, 40, 48, 56, 64]

export function isProfile(value: unknown): value is Profile {
  if (!value || typeof value !== 'object') return false
  const p = value as Partial<Profile>
  return (
    typeof p.id === 'string' &&
    !!p.id &&
    typeof p.name === 'string' &&
    !!p.name &&
    p.style !== undefined &&
    styles.includes(p.style) &&
    p.theme !== undefined &&
    themes.includes(p.theme) &&
    typeof p.accent === 'string' &&
    /^#[a-f0-9]{6}$/i.test(p.accent) &&
    typeof p.size === 'number' &&
    sizes.includes(p.size) &&
    typeof p.radius === 'number' &&
    radii.includes(p.radius) &&
    typeof p.height === 'number' &&
    heights.includes(p.height) &&
    typeof p.locked === 'boolean' &&
    typeof p.detail === 'boolean' &&
    typeof p.keys === 'string' &&
    p.keys.length < 64
  )
}

export function isWorkspace(value: unknown): value is readonly Profile[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every(isProfile) &&
    new Set(value.map((p) => p.id)).size === value.length
  )
}
