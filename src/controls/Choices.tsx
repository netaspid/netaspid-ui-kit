import { Button } from '../base/actions/Button'
import { Checkbox } from '../base/fields/Checkbox'
import { Input } from '../base/fields/Input'
import { Select } from '../base/selection/Select'
import { useMultiValue } from '../hooks/useMultiValue'
import { useValue } from '../hooks/useValue'
import { useLocale } from '../locale/useLocale'
import type { ChoiceButtonsProps, Choices, MultiChoiceProps } from './types'
import { useCheckGroup, useFilterList, useReorder, useSteps, useSuggestion } from './useChoices'

export function SingleChoice(props: Choices) {
  return <Select {...props} options={props.options.map((value) => ({ value, label: value }))} />
}

function ChoiceButtons({ grid, ...props }: ChoiceButtonsProps) {
  const [selected, change] = useValue(props, '')
  return (
    <fieldset className="ns-panel" disabled={props.disabled}>
      <legend>{props.label}</legend>
      <div className={grid ? 'ns-grid' : 'ns-row'}>
        {props.options.map((option) => (
          <Button
            key={option}
            size={grid ? 'lg' : undefined}
            variant="secondary"
            aria-pressed={selected === option}
            onClick={() => change(option)}
          >
            {option}
          </Button>
        ))}
      </div>
    </fieldset>
  )
}

export function Segments(props: Choices) {
  return <ChoiceButtons {...props} />
}
export function Tiles(props: Choices) {
  return <ChoiceButtons {...props} grid />
}
export function ToggleList(props: MultiChoiceProps) {
  const { selected: selection, toggle } = useMultiValue<string>(props)
  return (
    <fieldset className="ns-panel" disabled={props.disabled}>
      <legend>{props.label}</legend>
      {props.options.map((key) => (
        <Checkbox key={key} label={key} checked={selection.includes(key)} onChange={() => toggle(key)} />
      ))}
    </fieldset>
  )
}

export function CheckGroup(props: MultiChoiceProps) {
  const { selection, change, count, setMixed, toggleAll } = useCheckGroup(props)
  const { translate: t } = useLocale()
  return (
    <div className="ns-stack">
      <Checkbox
        label={t('All')}
        disabled={props.disabled || !props.options.length}
        ref={setMixed}
        checked={count > 0 && count === props.options.length}
        onChange={toggleAll}
      />
      <ToggleList {...props} value={selection} onChange={change} />
    </div>
  )
}

export function Reorder(props: MultiChoiceProps) {
  const { items, move, dragStart, dragOver, drop } = useReorder(props)
  const { translate: t } = useLocale()
  return (
    <fieldset className="ns-panel" disabled={props.disabled}>
      <legend>{props.label}</legend>
      <ol>
        {items.map((key, i) => (
          <li
            key={key}
            draggable={!props.disabled}
            onDragStart={dragStart(key)}
            onDragOver={dragOver}
            onDrop={drop(i)}
          >
            <div className="ns-row">
              {key}
              <Button
                variant="ghost"
                disabled={!i}
                aria-label={t('Move up {item}', { item: key })}
                onClick={() => move(i, i - 1)}
              >
                ↑
              </Button>
              <Button
                variant="ghost"
                disabled={i === items.length - 1}
                aria-label={t('Move down {item}', { item: key })}
                onClick={() => move(i, i + 1)}
              >
                ↓
              </Button>
            </div>
          </li>
        ))}
      </ol>
    </fieldset>
  )
}

export function Steps(props: Choices) {
  const { selected, change, i } = useSteps(props)
  const { translate: t } = useLocale()
  return (
    <div className="ns-stack">
      <Segments {...props} value={selected} onChange={change} />
      <div className="ns-row">
        <Button disabled={props.disabled || i <= 0} onClick={() => change(props.options[i - 1])}>
          {t('Previous')}
        </Button>
        <output>
          {i + 1} / {props.options.length}
        </output>
        <Button
          disabled={props.disabled || i >= props.options.length - 1}
          onClick={() => change(props.options[i + 1])}
        >
          {t('Next')}
        </Button>
      </div>
    </div>
  )
}

export function Suggestion(props: Choices) {
  const { text, visible, matches, onKeyDown, onChange, insert } = useSuggestion(props)
  return (
    <div className="ns-stack" onKeyDown={onKeyDown}>
      <Input disabled={props.disabled} label={props.label} value={text} onChange={onChange} />
      {visible && (
        <div className="ns-row">
          {matches.map((x) => (
            <Button key={x} onClick={() => insert(x)}>
              {x}
            </Button>
          ))}
        </div>
      )}
    </div>
  )
}

export function FilterList(props: Choices) {
  const { t, query, set, choices } = useFilterList(props)
  return (
    <div className="ns-stack">
      <Input
        label={props.label}
        disabled={props.disabled}
        type="search"
        value={query}
        onChange={(e) => set(e.target.value)}
      />
      {choices.length ? (
        <Segments {...props} options={choices} />
      ) : (
        <span role="status">{t('No matches')}</span>
      )}
    </div>
  )
}
