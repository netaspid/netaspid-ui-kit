import type { ComponentPropsWithRef } from 'react'
import type { IconName } from './iconNames'

/** Props for Icon. */
export interface IconProps
  extends Omit<ComponentPropsWithRef<'svg'>, 'name' | 'children' | 'dangerouslySetInnerHTML'> {
  /** Icon identifier from the catalog. */
  name: IconName
  /** Width and height in pixels. Defaults to 24. */
  size?: number
  /** Accessible name. Decorative icons use an empty label. */
  label?: string
  /** Outline geometry for the icon. */
  contour?: 'round' | 'sharp'
}
