# ColorPicker

`ColorPickerProps` требует `label: string`. Доступны `value?: string`, `defaultValue?: string` (#145BFA) и атрибуты HTML-поля, кроме `type`. Используйте формат `#RRGGBB`.

Результат — поле цвета с кодом в верхнем регистре. `onChange` получает событие HTML-поля, `event.target.value` содержит код цвета.

## Подключение

```tsx
import { ColorPicker } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <ColorPicker label="Акцент" defaultValue="#145BFA" onChange={event => console.log(event.target.value)} />
```
