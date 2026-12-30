# Autocomplete

`AutocompleteProps` совпадает с `SelectProps`. Нужны `label: string` и `options: readonly SelectOptionData[]` с полями `value` и `label`. Дополнительно доступны `value`, `defaultValue`, `disabled` и `placeholder` («Введите часть названия»).

Результат — выбор одного варианта с локальной фильтрацией по подписи и описанию. Требуется HTML Popover API. `onChange?(value: string)` получает ключ после выбора варианта.

## Подключение

```tsx
import { Autocomplete } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Autocomplete label="Город" options={[{ value: 'msk', label: 'Москва' }]}
  onChange={key => console.log(key)} />
```
