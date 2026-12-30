# Storefront

**Витрина и корзина**. Компонент отображает интерфейс в браузере внутри Shadow DOM. На сервере возвращает пустой контейнер. Действия изменяют локальное состояние. Внешние операции выполняет приложение.

## Подключение

```tsx
import { Storefront } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = (
  <Storefront
    onAction={command => console.log(command)}
    onExport={file => console.log(file.name, file.type, file.content)}
    onChange={state => console.log(state)}
  />
)
```

## Входные параметры

Все параметры и обработчики необязательны, кроме явно отмеченных.

`initialState?: Record<string, unknown>` переопределяет начальное состояние поверх встроенных значений. Изменение ссылки на входные данные пересоздаёт экземпляр. Для сохранения выбора используйте стабильные ссылки.

## Результат и события

`onChange?(state: Record<string, unknown>)` получает копию состояния при клике по элементу управления, вводе, выборе или отправке формы. Это уведомление о взаимодействии, значения могут повторяться.

Начальные поля сценария — `type: number`, `cart: array`.

`onAction?(command: string)` получает код команды при нажатии. Примеры — `type:0`, `add:0`, `subtract:0`, `download`.

`onExport?(file: { name: string, content: string, type: string })` получает имя, текст и MIME-тип файла при экспорте. Сохранение выполняет приложение.
