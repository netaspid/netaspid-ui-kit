# SplitButton

`SplitButtonProps` расширяет свойства Button. Обязательны `menuLabel: string`, `items: readonly MenuItem[]` и `onSelect: (value: string) => void`. Пункты имеют те же поля, что в Menu.

Результат — основная кнопка и кнопка меню. `onClick` получает событие основной кнопки, `onSelect` получает ключ пункта меню. Во время загрузки меню отключено.

## Подключение

```tsx
import { SplitButton } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <SplitButton menuLabel="Формат" items={[{ value: 'csv', label: 'CSV' }]}
  onClick={() => console.log('pdf')} onSelect={format => console.log(format)}>Скачать PDF</SplitButton>
```
