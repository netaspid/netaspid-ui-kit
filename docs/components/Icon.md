# Icon

`IconProps` принимает `name: IconName`, `size?: number` (24 px), `label?: string`, `contour?: 'round' | 'sharp'` (round) и атрибуты SVG, включая `strokeWidth`. Список доступных имён задаёт тип `IconName`.

Результат — SVG с цветом текста. С `label` иконка доступна как изображение, без него она декоративная. Неизвестное имя даёт `null`.

## Подключение

```tsx
import { Icon } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Icon name="drive" size={20} label="Диск" />
```
