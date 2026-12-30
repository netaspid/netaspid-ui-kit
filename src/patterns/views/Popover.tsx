import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderBasic } from '../renderers'

/** Pop-up. */
export type PopoverProps = ActionProps

const definition = {
  name: 'Popover',
  group: 'feedback',
  title: 'Pop-up',
}

export function PopoverView(props: PopoverProps) {
  return <PatternHost definition={definition} inputs={props} render={renderBasic} />
}
