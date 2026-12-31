import { Input } from '../base/fields/Input'
import { useLocale } from '../locale/useLocale'
import { SingleChoice } from './Choices'
import type { FilterConditionProps } from './types'
import { useFilterCondition } from './useChoices'

export function FilterCondition(props: FilterConditionProps) {
  const { rule, setField, setOperator, setValue } = useFilterCondition(props)
  const { translate: t } = useLocale()
  return (
    <div className="ns-row">
      <SingleChoice label={props.label} options={props.options} value={rule.field} onChange={setField} />
      <SingleChoice
        label={t('Operator')}
        options={props.operators}
        value={rule.operator}
        onChange={setOperator}
      />
      <Input label={t('Value')} value={rule.value} onChange={setValue} />
    </div>
  )
}
