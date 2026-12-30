# Avatar

`AvatarProps` требует `name: string`. Доступны `src?: string`, `initials?: string`, `color?: string` и `onClick?: () => void`.

Результат — изображение или инициалы. По умолчанию берутся первые буквы двух слов имени. С обработчиком аватар становится кнопкой и вызывает `onClick()` без аргументов.

## Подключение

```tsx
import { Avatar } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Avatar name="Анна Белова" onClick={() => console.log('Профиль')} />
```
