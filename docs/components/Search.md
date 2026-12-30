# Search

`SearchProps` принимает свойства Input, кроме `type` и `icon`. Обязателен `label: string`.

Результат — поле поиска с иконкой. `onChange` получает событие HTML-поля. Используйте `event.target.value` для фильтрации в приложении.

## Подключение

```tsx
import { Search } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Search label="Поиск" onChange={event => console.log(event.target.value)} />
```
