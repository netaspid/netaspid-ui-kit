# Tooltip

`TooltipProps` требует `children: ReactNode` для подписи и `content: ReactNode` для подсказки. Внутри уже есть кнопка, передавайте ей текст или иконку.

Результат — кнопка с подсказкой при наведении или фокусе. Escape скрывает подсказку. Внешних обработчиков нет.

## Подключение

```tsx
import { Tooltip } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = <Tooltip content="Время ответа в миллисекундах">Задержка</Tooltip>
```
