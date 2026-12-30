# Chip

`ChipProps` принимает свойства Button с фиксированным оформлением `secondary`, `selected?: boolean` и `defaultSelected?: boolean` (false).

Результат — кнопка с `aria-pressed`. После нажатия `onSelectedChange?(selected: boolean)` получает новое состояние. Вызов `event.preventDefault()` в `onClick` отменяет переключение.

## Подключение

```tsx
import { Chip } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Chip onSelectedChange={enabled => console.log(enabled)}>Избранное</Chip>
```
