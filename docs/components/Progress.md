# Progress

`ProgressProps` требует `label: string` и `value: number`. `max?: number` по умолчанию равен 100.

Результат — элемент `progress` и округлённый процент. Доля ограничена диапазоном от 0 до 1. При `max <= 0` отображается 0 %. Собственных событий нет.

## Подключение

```tsx
import { Progress } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Progress label="Загрузка" value={3} max={4} />
```
