import { useMultiValue } from '../../hooks/useMultiValue'
import { Tag } from '../actions/Tag'
import { ChoiceField } from './ChoiceField'
import type { MultiSelectProps } from './types'
import { selectedOptions } from './useChoice'

export function MultiSelect(props: MultiSelectProps) {
  const { selected, toggle, resetSelection } = useMultiValue(props)
  return (
    <div className="ns-multi-select">
      <ChoiceField
        {...props}
        multiple
        selected={selected}
        onSelect={toggle}
        resetSelection={resetSelection}
      />
      <div>
        {selectedOptions(props.options, selected).map((option) => (
          <Tag
            key={option.value}
            disabled={props.disabled || option.disabled}
            onRemove={() => toggle(option.value)}
          >
            {option.label}
          </Tag>
        ))}
      </div>
    </div>
  )
}
