# Skeleton

`SkeletonProps` принимает `lines?: number` (3), `avatar?: boolean` (true) и `label?: string` («Загрузка»).

Результат — заглушка с ролью `status`. Замените её содержимым после загрузки данных. Собственных событий нет.

## Подключение

```tsx
import { Skeleton } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Skeleton lines={2} avatar={false} label="Загрузка списка" />
```
