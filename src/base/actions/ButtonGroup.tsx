import { Button } from './Button'
import type { ButtonGroupProps } from './types'
import { useButtonGroup } from './useButtonGroup'

/** Select one option using buttons and arrow keys. */
export function ButtonGroup(props: ButtonGroupProps) {
  const { active, select, bind } = useButtonGroup(props)
  return (
    <div role="group" aria-label={props.label} className="ns-button-group">
      {props.options.map((item) => (
        <Button
          key={item.value}
          variant="ghost"
          size={props.size}
          {...bind(item)}
          disabled={item.disabled}
          aria-pressed={item === active}
          tabIndex={item === active ? 0 : -1}
          onClick={() => select(item)}
        >
          {item.label}
        </Button>
      ))}
    </div>
  )
}
