import { Button } from '../base/actions/Button'
import { Tag } from '../base/actions/Tag'
import { FileUpload } from '../base/fields/FileUpload'
import { Input } from '../base/fields/Input'
import { useValue } from '../hooks/useValue'
import { useLocale } from '../locale/useLocale'
import type { FileDropProps, RepeaterProps, SignatureProps, TextField, TokensProps } from './types'
import { useFileDrop, useHotkey, useRepeater, useSignature, useTokens } from './useEditors'

export function Tokens(props: TokensProps) {
  const { label, disabled } = props
  const { items, draft, set, add, remove, onKeyDown } = useTokens(props)
  const { translate: t } = useLocale()
  return (
    <div className="ns-stack">
      <div className="ns-row">
        {items.map((key) => (
          <Tag key={key} disabled={disabled} onRemove={() => remove(key)}>
            {key}
          </Tag>
        ))}
      </div>
      <Input
        label={label}
        disabled={disabled}
        value={draft}
        onChange={(e) => set(e.target.value)}
        onKeyDown={onKeyDown}
        action={
          <Button disabled={disabled || !draft.trim()} onClick={add}>
            {t('Add')}
          </Button>
        }
      />
    </div>
  )
}

export function Repeater(props: RepeaterProps) {
  const { items, replace, remove, add } = useRepeater(props)
  const { translate: t } = useLocale()
  return (
    <fieldset className="ns-panel">
      <legend>{props.label}</legend>
      {items.map((item, i) => (
        <Input
          key={i}
          label={props.label + ' ' + (i + 1)}
          value={item}
          onChange={replace(i)}
          action={
            <Button variant="ghost" onClick={() => remove(i)}>
              {t('Remove')}
            </Button>
          }
        />
      ))}
      <Button onClick={add}>{t('Add')}</Button>
    </fieldset>
  )
}

export function Hotkey(props: TextField) {
  const { value, onKeyDown } = useHotkey(props)
  return <Input label={props.label} disabled={props.disabled} value={value} readOnly onKeyDown={onKeyDown} />
}

export function FileDrop(props: FileDropProps) {
  const { items, dragOver, drop, picker, remove } = useFileDrop(props)
  const { translate: t } = useLocale()
  return (
    <section className="ns-panel" onDragOver={dragOver} onDrop={drop}>
      <FileUpload
        label={props.label}
        multiple
        disabled={props.disabled}
        key={picker.key}
        onChange={picker.onChange}
        autoFocus={picker.autoFocus}
      />
      {items.map((item, i) => (
        <Button variant="ghost" key={i} disabled={props.disabled} onClick={() => remove(i)}>
          {t('Remove')} {item.name}
        </Button>
      ))}
    </section>
  )
}

export function Markdown(props: TextField) {
  const [value, change] = useValue(props, '')
  return (
    <div className="ns-grid">
      <label>
        {props.label}
        <textarea
          className="ns-input"
          disabled={props.disabled}
          value={value}
          onChange={(e) => change(e.target.value)}
        />
      </label>
      <article>
        {value
          .split('\n')
          .map((line, i) =>
            line.startsWith('# ') ? (
              <h2 key={i}>{line.slice(2)}</h2>
            ) : (
              <p key={i}>
                {line.split('**').map((text, j) => (j % 2 ? <strong key={j}>{text}</strong> : text))}
              </p>
            ),
          )}
      </article>
    </div>
  )
}

export function Signature(props: SignatureProps) {
  const { strokes, sign, cancelStroke, typed, type, startStroke, extendStroke, endStroke, clear } =
    useSignature(props)
  const { translate: t } = useLocale()
  return (
    <div className="ns-panel">
      <svg
        role="img"
        aria-label={props.label}
        viewBox="0 0 300 120"
        style={{ touchAction: 'none', border: '1px solid currentColor' }}
        onPointerDown={startStroke}
        onPointerMove={extendStroke}
        onPointerUp={endStroke}
        onPointerCancel={cancelStroke}
      >
        {strokes.map((line, i) =>
          line.startsWith('text:') ? (
            <text x="10" y="65" fill="currentColor" key={i}>
              {line.slice(5)}
            </text>
          ) : (
            <path key={i} d={line} fill="none" stroke="currentColor" />
          ),
        )}
      </svg>
      <Input label={props.label} value={typed} onChange={(e) => type(e.target.value)} />
      <Button disabled={!typed} onClick={sign}>
        {t('Sign')}
      </Button>
      <Button onClick={clear}>{t('Clear')}</Button>
    </div>
  )
}
