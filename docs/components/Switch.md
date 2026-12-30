# Switch

`SwitchProps` требует `label: string` и принимает атрибуты HTML-поля, кроме `type` и `children`. Начальное состояние задаёт `defaultChecked`, управляемое — `checked`.

Результат — переключатель с ролью `switch`. `onChange` получает событие HTML-поля, новое состояние доступно в `event.target.checked`.

## Подключение

```tsx
import { Switch } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Switch label="Автосохранение" defaultChecked onChange={event => console.log(event.target.checked)} />
```
