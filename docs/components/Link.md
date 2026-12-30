# Link

`LinkProps` требует `href: string`, принимает `icon?: ReactNode` и стандартные атрибуты ссылки. Передайте текст через `children`.

Результат — ссылка `a` с декоративной иконкой перед текстом. `onClick` получает событие React для `HTMLAnchorElement`. Переход выполняет браузер.

## Подключение

```tsx
import { Link } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Link href="/settings">Настройки</Link>
```
