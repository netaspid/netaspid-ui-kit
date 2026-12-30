import { useLocale } from './LocaleProvider'
import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { IconButton, type IconButtonProps } from './IconButton'
import { Icon, type IconName } from './Icon'

/** One command in a menu. */
export interface MenuItem {
  /** Command identifier returned to the caller. */
  value: string
  /** Label for the control. */
  label: string
  /** Icon displayed with the label. */
  icon?: IconName
  /** Disable user interaction. */
  disabled?: boolean
}

/** Props for Menu. */
export interface MenuProps {
  /** Menu items in display order. */
  items: readonly MenuItem[]
  /** Called with the activated item value. */
  onSelect: (value: string) => void
  /** Overrides for the menu trigger button. */
  trigger?: Partial<IconButtonProps>
}

/** Open a list of commands from an icon button. */
export function Menu({ items, onSelect, trigger }: MenuProps) {
  const { translate: t } = useLocale()
  const id = useId()
  const button = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)

  function show(last = false) {
    const panel = menu.current
    if (!panel || !button.current) return
    panel.showPopover()
    setOpen(true)
    const rect = button.current.getBoundingClientRect()
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - panel.offsetWidth - 8))
    const top = rect.bottom + panel.offsetHeight + 8 <= window.innerHeight
      ? rect.bottom + 4
      : Math.max(8, rect.top - panel.offsetHeight - 4)
    panel.style.left = `${left}px`
    panel.style.top = `${top}px`
    const options = panel.querySelectorAll<HTMLButtonElement>('button:enabled')
    options[last ? options.length - 1 : 0]?.focus()
  }

  function close() {
    menu.current?.hidePopover()
    setOpen(false)
    button.current?.focus()
  }

  function move(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      event.preventDefault()
      close()
      return
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const options = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('button:enabled'))
    const index = options.indexOf(event.target as HTMLButtonElement)
    const offset = event.key === 'ArrowDown' ? 1 : -1
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? options.length - 1
      : (index + offset + options.length) % options.length
    options[next]?.focus()
  }

  return (
    <>
      <IconButton
        icon="more"
        aria-label={t('Open menu')}
        {...trigger}
        ref={button}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={id}
        popoverTarget={id}
        disabled={trigger?.disabled || !items.some(item => !item.disabled)}
        onClick={event => {
          event.preventDefault()
          if (menu.current?.matches(':popover-open')) close()
          else show()
        }}
        onKeyDown={event => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            show(event.key === 'ArrowUp')
          }
        }}
      />
      <div id={id} role="menu" ref={menu} className="ns-menu" popover="auto"
        aria-label={trigger?.['aria-label'] ?? t('Actions')}
        onToggle={event => setOpen(event.currentTarget.matches(':popover-open'))}
        onKeyDown={move}
        onBlur={event => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)
            && event.relatedTarget !== button.current) menu.current?.hidePopover()
        }}>
        {items.map(item => (
          <button key={item.value} type="button" role="menuitem" tabIndex={-1}
            disabled={item.disabled} onClick={() => {
              close()
              onSelect(item.value)
            }}>
            {item.icon && <Icon name={item.icon} size={18} />}
            {item.label}
          </button>
        ))}
      </div>
    </>
  )
}
