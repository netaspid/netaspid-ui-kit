# Slider

`SliderProps` требует `label: string`. Доступны `value?: number`, `defaultValue?: number` (50), `unit?: string` (%), `min`, `max`, `step` и остальные атрибуты поля, кроме `type`.

Результат — ползунок с текущим значением. `onChange` получает событие HTML-поля. Для числа используйте `event.target.valueAsNumber`.

## Подключение

```tsx
import { Slider } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Slider label="Яркость" min={0} max={100} onChange={event => console.log(event.target.valueAsNumber)} />
```
