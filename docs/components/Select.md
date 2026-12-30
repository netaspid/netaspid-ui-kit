# Select

`SelectProps` требует `label: string` и `options: readonly SelectOptionData[]`. Вариант содержит `value`, `label` и необязательные `description`, `icon`, `disabled`. Доступны `placeholder?: string`, `disabled?: boolean`, `value?: string` и `defaultValue?: string`.

Результат — поле с выпадающим списком и поиском по подписи и описанию. Требуется HTML Popover API. `onChange?(value: string)` получает ключ выбранного варианта.

## Подключение

```tsx
import { Select } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Select label="Период" options={[{ value: 'day', label: 'День' }]}
  onChange={key => console.log(key)} />
```
