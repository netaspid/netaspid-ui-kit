# FileUpload

`FileUploadProps` требует `label: string`. Принимает атрибуты HTML-поля, кроме `type` и `value`. Укажите `accept` для типов файлов и `multiple` для выбора нескольких файлов.

Результат — поле выбора с именами файлов. `onChange` получает событие HTML-поля, `event.target.files` содержит `FileList | null`. Передачу на сервер выполняет приложение.

## Подключение

```tsx
import { FileUpload } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <FileUpload label="Выбрать файлы" multiple accept="image/*"
  onChange={event => console.log(Array.from(event.target.files ?? []))} />
```
