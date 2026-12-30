# SelectOption

`SelectOptionProps` требует `value: string` и `label: string`. Дополнительно доступны `description?: string`, `icon?: IconName`, `disabled?: boolean`, `selected?: boolean`, `active?: boolean` и `id?: string`.

Результат — вариант с ролью `option`. `selected` задаёт отметку выбора, `active` управляет доступностью через Tab. `onSelect?(value: string)` получает ключ при выборе.

## Подключение

```tsx
import { SelectOption } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <div role="listbox" aria-label="Период">
  <SelectOption value="day" label="День" onSelect={value => console.log(value)} />
</div>
```
