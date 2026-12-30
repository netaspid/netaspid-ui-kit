# MegaMenu

**Мегаменю**. Компонент отображает интерфейс в браузере внутри Shadow DOM. На сервере возвращает пустой контейнер. Действия изменяют локальное состояние. Внешние операции выполняет приложение.

## Подключение

```tsx
import { MegaMenu } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = (
  <MegaMenu
    onAction={command => console.log(command)}
    onNavigate={target => console.log(target)}
    onChange={state => console.log(state)}
  />
)
```

## Входные параметры

Можно передать обработчики событий.

## Результат и события

`onChange?(state: Record<string, unknown>)` получает копию состояния при клике по элементу управления, вводе, выборе или отправке формы. Это уведомление о взаимодействии, значения могут повторяться.

Состояние интерфейса хранится в DOM. `onChange` возвращает пустой объект по умолчанию, даже если на экране изменилось значение.

`onAction?(command: string)` получает код команды при нажатии. Примеры — `1`.

`onNavigate?(target: string)` получает адрес внутренней ссылки без знака #, например `item-KnowledgeSite`. Переход выполняет приложение.
