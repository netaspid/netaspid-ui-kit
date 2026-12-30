# LicenseScene

**Распределение лицензий**. Компонент отображает интерфейс в браузере внутри Shadow DOM. На сервере возвращает пустой контейнер. Действия изменяют локальное состояние. Внешние операции выполняет приложение.

## Подключение

```tsx
import { LicenseScene, type DomainProfile } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

const profile: DomainProfile = {
  code: "License",
  type: "quota",
  name: "Подписки и лицензии",
  ic: "key",
  names: ["Studio","Office","Design"],
  stages: ["Заявка","Подготовка","Назначено"],
  measure: "Места",
  unit: "шт.",
  base: 35,
  verb: "Назначить",
}

export const example = (
  <LicenseScene
    profile={profile}
    onAction={command => console.log(command)}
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

Снимок сценария содержит `ix` (индекс объекта), `sel` (выбор), `rows` (объекты с полями `id`, `name`, `v`, `p`, `owner`), `track` и `hist` (история), `done` (отметки выполнения). Дополнительные поля `unit`, `checks`, `busy`, `assigned`, `cap`, `cut` зависят от типа процесса.

`onAction?(command: string)` получает код команды при нажатии. Примеры — `obj:0`.
