# Input

`InputProps` требует `label: string`. Поддерживает атрибуты HTML-поля, кроме `size` и `children`, а также `hint`, `error`, `icon`, `action` типа `ReactNode`. Без `id` создаётся уникальный идентификатор.

Результат — поле с подписью, иконкой и действием. Ошибка заменяет подсказку. `onChange` получает `React.ChangeEvent<HTMLInputElement>`. Читайте введённый текст в `event.target.value`.

## Подключение

```tsx
import { Input } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Input label="Пул" hint="Укажите имя" onChange={event => console.log(event.target.value)} />
```
