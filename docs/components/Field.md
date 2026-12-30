# Field

`FieldProps` требует `label: string`. Доступны `hint?: ReactNode`, `error?: ReactNode`, `id?: string` и `children?: ReactNode`. Передайте одинаковый `id` обёртке и своему полю.

Результат — подпись, поле и подсказка или ошибка. Без дочернего элемента создаётся обычный `input` с автоматически сгенерированным идентификатором. События обрабатывает вложенное поле.

## Подключение

```tsx
import { Field } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Field label="Название" id="title" hint="До 40 символов">
  <input id="title" maxLength={40} aria-describedby="title-hint" />
</Field>
```
