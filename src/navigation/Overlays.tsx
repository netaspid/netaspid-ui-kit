import { useId } from 'react'
import { Button } from '../base/actions/Button'
import { FilterList } from '../controls/Choices'
import type { Choices } from '../controls/types'
import { useLocale } from '../locale/useLocale'
import type { DialogProps, PopoverProps } from './types'
import { useCommandPalette, useModal } from './useOverlays'

export function Modal(props: DialogProps) {
  const { label, children, side } = props
  const { open, change, ref, trigger, id, cancel } = useModal(props)
  const { translate: t } = useLocale()
  return (
    <>
      <Button ref={trigger} aria-haspopup="dialog" aria-expanded={open} onClick={() => change(true)}>
        {label}
      </Button>
      <dialog
        ref={ref}
        aria-labelledby={id}
        className="ns-dialog"
        style={side ? { marginInlineEnd: 0, height: '100%' } : undefined}
        onCancel={cancel}
      >
        <div className="ns-stack">
          <h2 id={id}>{label}</h2>
          {children}
          <Button onClick={() => change(false)}>{t('Close')}</Button>
        </div>
      </dialog>
    </>
  )
}

export function Drawer(props: DialogProps) {
  return <Modal {...props} side />
}

export function Popover({ label, children }: PopoverProps) {
  const id = useId()
  return (
    <>
      <Button popoverTarget={id}>{label}</Button>
      <div id={id} className="ns-dialog" popover="auto">
        {children}
      </div>
    </>
  )
}

export function CommandPalette(props: Choices) {
  const { open, change, select } = useCommandPalette(props)
  return (
    <Modal label={props.label} value={open} onChange={change}>
      <FilterList {...props} onChange={select} />
    </Modal>
  )
}
