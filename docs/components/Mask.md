# Mask

`MaskProps` принимает свойства Input, кроме `type`, с текстовыми `value?: string` и `defaultValue?: string`. Обязателен `label: string`.

Результат — поле WWN. Оставляет до 16 шестнадцатеричных символов, переводит в верхний регистр и разделяет пары двоеточиями. `onChange?(value: string)` получает уже отформатированную строку, включая промежуточный ввод.

## Подключение

```tsx
import { Mask } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Mask label="WWN" defaultValue="5000c500" onChange={value => console.log(value)} />
```
