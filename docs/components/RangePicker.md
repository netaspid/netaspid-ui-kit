# RangePicker

`RangePickerProps` принимает `start?: string` и `end?: string` как начальные значения в формате `YYYY-MM-DD`. По умолчанию оба поля пусты.

Результат — два поля даты и сообщение о корректности диапазона. `onChange?(start: string, end: string)` вызывается при изменении любой даты, включая неполный или обратный диапазон. Проверяйте обе строки перед сохранением.

## Подключение

```tsx
import { RangePicker } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <RangePicker start="2026-12-01" onChange={(start, end) => console.log(start, end)} />
```
