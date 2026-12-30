# TextArea

`TextAreaProps` требует `label: string`. Принимает `error?: ReactNode` и атрибуты `textarea`, включая `rows`, `maxLength`, `value` и `defaultValue`.

Результат — многострочное поле. При заданном `maxLength` отображается счётчик символов. `onChange` получает `React.ChangeEvent<HTMLTextAreaElement>` с текстом в `event.target.value`.

## Подключение

```tsx
import { TextArea } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <TextArea label="Описание" rows={3} maxLength={120}
  onChange={event => console.log(event.target.value)} />
```
