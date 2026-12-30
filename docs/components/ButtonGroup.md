# ButtonGroup

`ButtonGroupProps` требует `label: string` и `options: readonly ButtonGroupOption[]`. У каждого варианта есть `value`, `label` и необязательный `disabled`. Дополнительно доступны `size?: ButtonSize`, `value?: string`, `defaultValue?: string`.

Результат — группа с одним активным вариантом. По умолчанию выбран первый доступный. `onChange?(value: string)` получает новый ключ при выборе мышью или клавиатурой.

## Подключение

```tsx
import { ButtonGroup } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <ButtonGroup label="Период" options={[
  { value: 'day', label: 'День' }, { value: 'week', label: 'Неделя' },
]} onChange={value => console.log(value)} />
```
