import { Button } from '../base/actions/Button'
import { MenuList } from '../base/actions/Menu'
import { useMenu } from '../base/actions/useMenu'
import type { ContextMenuProps } from './types'

export function ContextMenu(props: ContextMenuProps) {
  const { trigger, list, onContextMenu } = useMenu(props, props.disabled)
  return (
    <div className="ns-stack">
      <Button {...trigger} onContextMenu={onContextMenu}>
        {props.label}
      </Button>
      {list && <MenuList {...list} label={props.label} />}
    </div>
  )
}
