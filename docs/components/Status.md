# Status

`StatusProps` требует `children: ReactNode`. `tone?: 'success' | 'warning' | 'danger' | 'neutral'` по умолчанию равен `neutral`.

Результат — текстовая метка состояния. Собственных событий нет.

## Подключение

```tsx
import { Status } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Status tone="success">Подключено</Status>
```
