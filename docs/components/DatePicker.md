# DatePicker

`DatePickerProps` принимает свойства Input, кроме `type`. Обязателен `label: string`. Для `value`, `defaultValue`, `min` и `max` используйте формат `YYYY-MM-DD`.

Результат — нативное поле даты. `onChange` получает событие HTML-поля, `event.target.value` содержит строку даты или пустую строку.

## Подключение

```tsx
import { DatePicker } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <DatePicker label="Начало" defaultValue="2026-12-30"
  onChange={event => console.log(event.target.value)} />
```
