# MunicipalResourceTimeline

**Сроки · Городские сервисы**. Компонент отображает интерфейс в браузере внутри Shadow DOM. На сервере возвращает пустой контейнер. Действия изменяют локальное состояние. Внешние операции выполняет приложение.

## Подключение

```tsx
import { MunicipalResourceTimeline, type DomainProfile } from 'netaspid-ui-kit'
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
  <MunicipalResourceTimeline
    profile={profile}
    onAction={command => console.log(command)}
    onNavigate={target => console.log(target)}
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

Индекс объекта хранится в `i`. Выбор и ввод во вложенном элементе отражаются в `inner`, включая его `i`, `k`, `set`, `vals` и `options`.

Начальный снимок содержит `i: 0` и `k: 0` для индексов, `q: 1` для количества, `x: false` для переключения, `set: [0]` для выбора, `vals: {}` для ввода и `items: null`. Набор изменяемых полей зависит от действия.

`onAction?(command: string)` получает код команды при нажатии. Примеры — `i:0`, `i:-1`.

`onNavigate?(target: string)` получает адрес внутренней ссылки без знака #, например `item-MunicipalScene`. Переход выполняет приложение.
