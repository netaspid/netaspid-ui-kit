# DashboardGrid

**Конструктор панелей**. Компонент отображает интерфейс в браузере внутри Shadow DOM. На сервере возвращает пустой контейнер. Действия изменяют локальное состояние. Внешние операции выполняет приложение.

## Подключение

```tsx
import { DashboardGrid } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = (
  <DashboardGrid
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

## Входные параметры

Можно передать обработчики событий.

## Результат и события

`onChange?(state: Record<string, unknown>)` получает копию состояния при клике по элементу управления, вводе, выборе или отправке формы. Это уведомление о взаимодействии, значения могут повторяться.

Состояние интерфейса хранится в DOM. `onChange` возвращает пустой объект по умолчанию, даже если на экране изменилось значение.

`onAction?(command: string)` получает код команды при нажатии. Примеры — `width`, `movefirst`.
