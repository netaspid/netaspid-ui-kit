# DashboardStudio

**Конструктор дашборда**. Компонент отображает интерфейс в браузере внутри Shadow DOM. На сервере возвращает пустой контейнер. Действия изменяют локальное состояние. Внешние операции выполняет приложение.

## Подключение

```tsx
import { DashboardStudio } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = (
  <DashboardStudio
    series={{ read: [10, 20, 15], write: [5, 8, 6] }}
    onAction={command => console.log(command)}
    onExport={file => console.log(file.name, file.type, file.content)}
    onChange={state => console.log(state)}
  />
)
```

## Входные параметры

Все параметры и обработчики необязательны, кроме явно отмеченных.

`series?: { read: readonly number[], write: readonly number[] }` задаёт ряды чтения и записи. Два массива одинаковой длины, минимум две конечные числовые точки в каждом. Без данных используются нулевые значения. Отдельные графики используют только часть ряда или только `read`.

`initialState?: Record<string, unknown>` переопределяет начальное состояние поверх встроенных значений. Изменение ссылки на входные данные пересоздаёт экземпляр. Для сохранения выбора используйте стабильные ссылки.

## Результат и события

`onChange?(state: Record<string, unknown>)` получает копию состояния при клике по элементу управления, вводе, выборе или отправке формы. Это уведомление о взаимодействии, значения могут повторяться.

Начальные поля сценария — `past: array`, `future: array`, `values: array`, `period: number`.

`onAction?(command: string)` получает код команды при нажатии. Примеры — `period:0`, `zoomreset`, `undo`, `json`.

`onExport?(file: { name: string, content: string, type: string })` получает имя, текст и MIME-тип файла при экспорте. Сохранение выполняет приложение.
