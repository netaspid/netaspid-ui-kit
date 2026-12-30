# Spinner

`SpinnerProps` требует `label: string`. Размер индикатора `size?: number` по умолчанию равен 20 px.

Результат — индикатор с подписью и ролью `status`. Собственных событий нет.

## Подключение

```tsx
import { Spinner } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Spinner label="Подключение" size={24} />
```
