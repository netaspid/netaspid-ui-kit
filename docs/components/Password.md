# Password

`PasswordProps` принимает свойства Input, кроме `type` и `action`. Обязателен `label: string`. По умолчанию пароль скрыт.

Результат — поле с кнопкой показа пароля. `onChange` получает событие HTML-поля с текущим текстом в `event.target.value`. Переключение видимости сохраняет введённый текст.

## Подключение

```tsx
import { Password } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Password label="Пароль" name="password" autoComplete="current-password" />
```
