# EquipmentMap

**Карта оборудования**. Компонент отображает интерфейс в браузере внутри Shadow DOM. На сервере возвращает пустой контейнер. Действия изменяют локальное состояние. Внешние операции выполняет приложение.

## Подключение

```tsx
import { EquipmentMap } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export const example = (
  <EquipmentMap
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

## Входные параметры

Все параметры и обработчики необязательны, кроме явно отмеченных.

`initialState?: Record<string, unknown>` переопределяет начальное состояние поверх встроенных значений. Изменение ссылки на входные данные пересоздаёт экземпляр. Для сохранения выбора используйте стабильные ссылки.

## Результат и события

`onChange?(state: Record<string, unknown>)` получает копию состояния при клике по элементу управления, вводе, выборе или отправке формы. Это уведомление о взаимодействии, значения могут повторяться.

Начальные поля сценария — `id: number`, `view: number`, `filter: number`, `lost: array`, `led: array`.

`onAction?(command: string)` получает код команды при нажатии. Примеры — `view:0`, `filter:0`, `slot:0`.
