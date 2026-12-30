# EstateResourceTimeline

**Сроки · Недвижимость**. Компонент отображает интерфейс в браузере внутри Shadow DOM. На сервере возвращает пустой контейнер. Действия изменяют локальное состояние. Внешние операции выполняет приложение.

## Подключение

```tsx
import { EstateResourceTimeline, type DomainProfile } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

const profile: DomainProfile = {
  code: "Estate",
  type: "flow",
  name: "Недвижимость",
  ic: "building",
  names: ["Студия 24","Лот 39","Дом 12"],
  stages: ["Лид","Показ","Бронь"],
  measure: "Площадь",
  unit: "м²",
  base: 68,
  verb: "Перевести",
}

export const example = (
  <EstateResourceTimeline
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

`onNavigate?(target: string)` получает адрес внутренней ссылки без знака #, например `item-EstateScene`. Переход выполняет приложение.
