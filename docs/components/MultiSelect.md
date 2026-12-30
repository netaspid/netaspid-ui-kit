# MultiSelect

`MultiSelectProps` требует `label: string` и `options: readonly SelectOptionData[]`. У каждого варианта есть `value`, `label` и необязательные `icon`, `description`, `disabled`. Доступны `placeholder`, `disabled`, `value?: readonly string[]` и `defaultValue?: readonly string[]` (пустой массив).

Результат — список с поиском и метками. Требуется HTML Popover API. При выборе и снятии отметки `onChange?(values: string[])` получает полный новый массив ключей.

## Подключение

```tsx
import { MultiSelect } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <MultiSelect label="Группы" options={[
  { value: 'a', label: 'Первая' }, { value: 'b', label: 'Вторая' },
]} onChange={keys => console.log(keys)} />
```
