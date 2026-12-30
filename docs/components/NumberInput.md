# NumberInput

`NumberInputProps` требует `label: string`. Доступны `id`, `hint`, `error`, `disabled`, `value`, `defaultValue`, `min` (0), `max` (без верхней границы) и `step` (1). Начальное число по умолчанию равно `min`.

Результат — числовое поле с кнопками изменения. `onChange?(value: number)` получает новое число в пределах диапазона. При потере фокуса ввод приводится к допустимому значению.

## Подключение

```tsx
import { NumberInput } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <NumberInput label="ГиБ" min={1} max={1024} defaultValue={64}
  onChange={value => console.log(value)} />
```
