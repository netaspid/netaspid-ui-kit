import { useLocale } from '../../locale/useLocale'
import { Icon } from '../icons/Icon'
import { IconButton } from './IconButton'
import type { MenuListProps, MenuProps } from './types'
import { useMenu, useMenuList } from './useMenu'

export function MenuList(props: MenuListProps) {
  const { bind, panel } = useMenuList(props)
  return (
    <div {...panel} id={props.id} role="menu" className="ns-menu" aria-label={props.label}>
      {props.items.map((item) => (
        <button
          {...bind(item)}
          key={item.value}
          type="button"
          role="menuitem"
          tabIndex={-1}
          disabled={item.disabled}
          onClick={() => props.onSelect(item.value)}
        >
          {item.icon && <Icon name={item.icon} size={18} />}
          {item.label}
        </button>
      ))}
    </div>
  )
}

/** Open a list of commands from an icon button. */
export function Menu(props: MenuProps) {
  const { translate: t } = useLocale()
  const { trigger, list } = useMenu(props, props.trigger?.disabled)
  return (
    <>
      <IconButton icon="more" aria-label={t('Open menu')} {...props.trigger} {...trigger} />
      {list && <MenuList {...list} label={props.trigger?.['aria-label'] ?? t('Actions')} />}
    </>
  )
}
