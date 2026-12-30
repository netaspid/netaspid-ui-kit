# Checkbox

`CheckboxProps` требует `label: string` и принимает атрибуты HTML-поля, кроме `type` и `children`. Используйте `checked` или `defaultChecked`.

Результат — флажок. `onChange` получает событие HTML-поля, новое состояние доступно в `event.target.checked`.

## Подключение

```tsx
import { Checkbox } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Checkbox label="Уведомления" onChange={event => console.log(event.target.checked)} />
```
