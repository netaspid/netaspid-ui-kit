# SavedViews

**Именованные представления**. Компонент отображает интерфейс в браузере внутри Shadow DOM. На сервере возвращает пустой контейнер. Действия изменяют локальное состояние. Внешние операции выполняет приложение.

## Подключение

```tsx
import { SavedViews } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

const rows = [
  { id: 'p-1', name: 'Сайт', stage: 1, owner: 0, amount: 150000, pct: 50, date: 14 },
  { id: 'p-2', name: 'Склад', stage: 2, owner: 1, amount: 220000, pct: 80, date: 18 },
  { id: 'p-3', name: 'Офис', stage: 0, owner: 2, amount: 90000, pct: 10, date: 21 },
  { id: 'p-4', name: 'Портал', stage: 3, owner: 3, amount: 350000, pct: 100, date: 25 },
]

export const example = (
  <SavedViews
    rows={rows}
    onAction={command => console.log(command)}
    onExport={file => console.log(file.name, file.type, file.content)}
    onChange={state => console.log(state.activeId, state.selectedIds)}
  />
)
```

## Входные параметры

Все параметры и обработчики необязательны, кроме явно отмеченных.

`rows?: readonly GridRecord[]` задаёт записи. Без строк отображается пустое состояние. `id` — уникальная строка, `name` — название. `stage` и `owner` — индексы от 0 до 3, `amount` — сумма в рублях, `pct` — процент от 0 до 100, `date` — день декабря. `ic?: IconName` по умолчанию равен `folder`.

`initialState?: Record<string, unknown>` переопределяет начальное состояние поверх встроенных значений. Изменение ссылки на входные данные пересоздаёт экземпляр. Для сохранения выбора используйте стабильные ссылки.

## Результат и события

`onChange?(state: Record<string, unknown>)` получает копию состояния при клике по элементу управления, вводе, выборе или отправке формы. Это уведомление о взаимодействии, значения могут повторяться.

С переданными `rows` снимок содержит `activeId` и `selectedIds` с исходными ключами. Внутренние поля `id` и `sel` используют индексы. `sort` задаёт номер колонки, `sign` — направление, `query` — фильтр, `page` — страницу с нуля.

`onAction?(command: string)` получает код команды при нажатии. Примеры — `saveView`, `panel:filter`, `panel:columns`, `csv`.

`onExport?(file: { name: string, content: string, type: string })` получает имя, текст и MIME-тип файла при экспорте. Сохранение выполняет приложение.
