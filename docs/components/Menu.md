# Menu

`MenuProps` требует `items: readonly MenuItem[]` и `onSelect: (value: string) => void`. Пункт содержит `value: string`, `label: string`, `icon?: IconName` и `disabled?: boolean`. `trigger?: Partial<IconButtonProps>` настраивает кнопку открытия.

Результат — кнопка и всплывающее меню. Требуется поддержка HTML Popover API. После выбора доступного пункта меню закрывается, фокус возвращается на кнопку, `onSelect` получает ключ пункта.

## Подключение

```tsx
import { Menu } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Menu items={[{ value: 'copy', label: 'Копировать' }]}
  onSelect={key => console.log(key)} />
```
