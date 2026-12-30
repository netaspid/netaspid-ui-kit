# Radio

`RadioProps` требует `label: string` и принимает атрибуты HTML-поля, кроме `type` и `children`. Объединяйте варианты одинаковым `name` и задавайте разные `value`.

Результат — переключатель одного варианта. `onChange` получает событие HTML-поля при выборе. Ключ доступен в `event.target.value`.

## Подключение

```tsx
import { Radio } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Radio name="period" value="day" label="День" onChange={event => console.log(event.target.value)} />
```
