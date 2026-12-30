# IconButton

`IconButtonProps` требует `icon: IconName` и `aria-label: string`. Поддерживает свойства Button, кроме `children` и `iconPosition`. По умолчанию `variant="ghost"`, подсказка `title` повторяет доступное имя.

Результат — кнопка с иконкой. `onClick` получает событие React для HTML-кнопки, если кнопка активна.

## Подключение

```tsx
import { IconButton } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <IconButton icon="refresh" aria-label="Обновить" onClick={() => location.reload()} />
```
