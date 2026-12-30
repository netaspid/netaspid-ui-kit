# Tag

`TagProps` требует `children: string` и `onRemove: () => void`. Поддерживает свойства Button, кроме `variant`, `icon` и `onClick`.

Результат — метка с кнопкой удаления. Нажатие вызывает `onRemove()` без аргументов. Удалите метку из списка в родительском компоненте.

## Подключение

```tsx
import { Tag } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Tag onRemove={() => console.log('Удалить метку')}>Сервер</Tag>
```
