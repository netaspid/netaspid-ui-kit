# MunicipalReport

**Выгрузка полей · Городские сервисы**. Компонент отображает интерфейс в браузере внутри Shadow DOM. На сервере возвращает пустой контейнер. Действия изменяют локальное состояние. Внешние операции выполняет приложение.

## Подключение

```tsx
import { MunicipalReport, type DomainProfile } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

const profile: DomainProfile = {
  code: "Municipal",
  type: "flow",
  name: "Городские сервисы",
  ic: "pin-map",
  names: ["Освещение","Парк","Тротуар"],
  stages: ["Заявка","Работа","Приёмка"],
  measure: "Заявители",
  unit: "чел.",
  base: 34,
  verb: "Перевести",
}

export const example = (
  <MunicipalReport
    profile={profile}
    onAction={command => console.log(command)}
    onExport={file => console.log(file.name, file.type, file.content)}
    onChange={state => console.log(state)}
  />
)
```

## Входные параметры

Все параметры и обработчики необязательны, кроме явно отмеченных.

**Обязательный** `profile: DomainProfile`. Укажите код, название, тип процесса, иконку, три объекта в `names` и три этапа в `stages`. `measure`, `unit` и `base` задают показатель, единицу и базовую величину. `verb` задаёт подпись действия. В примере перечислены все поля.

`initialState?: Record<string, unknown>` переопределяет начальное состояние поверх встроенных значений. Изменение ссылки на входные данные пересоздаёт экземпляр. Для сохранения выбора используйте стабильные ссылки.

## Результат и события

`onChange?(state: Record<string, unknown>)` получает копию состояния при клике по элементу управления, вводе, выборе или отправке формы. Это уведомление о взаимодействии, значения могут повторяться.

Индекс `k` выбирает этапы (0) или значения (1). Экспорт возвращает JSON с полями `name` и `stage` или названием показателя.

Начальный снимок содержит `i: 0` и `k: 0` для индексов, `q: 1` для количества, `x: false` для переключения, `set: [0]` для выбора, `vals: {}` для ввода и `items: null`. Набор изменяемых полей зависит от действия.

`onAction?(command: string)` получает код команды при нажатии. Примеры — `k:0`, `export`.

`onExport?(file: { name: string, content: string, type: string })` получает имя, текст и MIME-тип файла при экспорте. Сохранение выполняет приложение.
