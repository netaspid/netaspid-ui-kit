# OptionList

`OptionListProps` требует `label: string`, `options: readonly SelectOptionData[]` и `onSelect: (value: string) => void`. Вариант содержит `value`, `label` и необязательные `description`, `icon`, `disabled`. Доступны `selected?: readonly string[]` (пустой массив) и `multiple?: boolean`.

Результат — список с навигацией стрелками. `onSelect` передаёт один ключ. Обновляйте `selected` в родителе, в том числе при множественном выборе.

## Подключение

```tsx
import { OptionList } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <OptionList label="Период" options={[{ value: 'day', label: 'День' }]}
  onSelect={value => console.log(value)} />
```
