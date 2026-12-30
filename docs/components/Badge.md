# Badge

`BadgeProps` требует `children: ReactNode` и `count: number`. `max?: number` по умолчанию равен 99.

Результат — содержимое со счётчиком. При `count <= 0` счётчик скрыт, выше порога виден текст вида `99+`. Собственных событий нет.

## Подключение

```tsx
import { Badge } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Badge count={12} max={9}>Сообщения</Badge>
```
