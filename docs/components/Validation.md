# Validation

`ValidationProps` требует `label: string` и `validate: (value: string) => string | undefined`. Доступны `defaultValue?: string` (пустая строка) и свойства Input, кроме `error`, `action` и `value`.

Результат — поле с проверкой при рендеринге, включая первое отображение. Возвращайте из `validate` сообщение об ошибке или `undefined`. `onChange` получает событие HTML-поля с введённым текстом.

## Подключение

```tsx
import { Validation } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Validation label="Имя" validate={value => value.trim() ? undefined : 'Введите имя'}
  onChange={event => console.log(event.target.value)} />
```
