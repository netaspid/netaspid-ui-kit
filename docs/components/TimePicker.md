# TimePicker

`TimePickerProps` принимает свойства Input, кроме `type`. Обязателен `label: string`. Используйте `HH:mm` или `HH:mm:ss` для значений времени. `step` задаётся в секундах.

Результат — нативное поле времени. `onChange` получает событие HTML-поля, `event.target.value` содержит время или пустую строку.

## Подключение

```tsx
import { TimePicker } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <TimePicker label="Время" defaultValue="09:30" onChange={event => console.log(event.target.value)} />
```
