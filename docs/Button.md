# Button

Кнопка для действия или отправки формы. Импортируйте стили один раз в точке входа приложения. Для работы нужны React 19 и TypeScript с поддержкой JSX, если вы используете типы.

```tsx
import { Button, type ButtonProps } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

type SaveButtonProps = {
  saving: boolean
  onSave: NonNullable<ButtonProps['onClick']>
}

export function SaveButton({ saving, onSave }: SaveButtonProps) {
  return (
    <Button loading={saving} onClick={onSave}>
      Сохранить
    </Button>
  )
}
```

## Входные параметры

Все свойства необязательны. Компонент принимает стандартные атрибуты HTML-кнопки, включая `name`, `value`, `form`, `className`, `aria-*` и `ref`.

| Свойство | Тип | По умолчанию | Поведение |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | Видимая подпись. Для кнопки без текста задайте `aria-label`. |
| `variant` | `ButtonVariant` | `primary` | `primary`, `secondary`, `ghost` или `danger`. |
| `size` | `ButtonSize` | По плотности | `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl` соответствуют высотам 20, 24, 32, 40, 48, 56, 64 пикселя. |
| `type` | `button` / `submit` / `reset` | `button` | Для отправки формы явно задайте `type="submit"`. |
| `icon` | `ReactNode` | — | Декоративная иконка. Во время загрузки её заменяет индикатор. |
| `iconPosition` | `leading` / `trailing` | `leading` | Расположение иконки или индикатора относительно текста. |
| `loading` | `boolean` | `false` | Сохраняет фокус, устанавливает `aria-busy` и `aria-disabled`, блокирует повторные нажатия. |
| `disabled` | `boolean` | `false` | Отключает кнопку средствами браузера. При одновременном `loading` приоритет у `disabled`. |

## Результат и события

- Результат рендеринга — HTML-элемент `button`. Через `ref` доступен `HTMLButtonElement`.
- `onClick(event)` получает `React.MouseEvent<HTMLButtonElement>` при активации мышью или клавиатурой. При `loading` или `disabled` обработчик пропускается.
- Состоянием загрузки управляет приложение. Установите `loading` на время операции и сбросьте после её завершения.

## Оформление

Атрибуты контейнера `data-style` и `data-theme` задают стиль и тему. По умолчанию используется `enterprise` с темой `light`. Доступны стили `enterprise`, `minimal`, `material`, `soft`, `premium` и темы `light`, `graphite`, `oled`, `paper`.

При отсутствии `size` плотность `data-density` выбирает размер `sm` для `compact`, `md` для `regular` и `lg` для `relaxed`.
