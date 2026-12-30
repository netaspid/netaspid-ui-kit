# netaspid-ui-kit

Библиотека интерфейсов для React 19 с типами TypeScript, 768 иконками и 2 579 компонентами. В [справочнике](docs/README.md) для каждого компонента есть пример TSX, параметры и описание результата.

## Установка

В корне библиотеки выполните команды.

```sh
npm ci
npm run build
npm pack
```

Перенесите архив в проект приложения и установите его.

```sh
npm install ./netaspid-ui-kit-0.1.0.tgz
```

## Подключение

Импортируйте стили один раз в точке входа приложения. Используйте именованные экспорты в компонентах.

```tsx
import { Button, Input } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export function SearchForm({ onSearch }: { onSearch: (query: string) => void }) {
  return (
    <form onSubmit={event => {
      event.preventDefault()
      onSearch(String(new FormData(event.currentTarget).get('query') ?? ''))
    }}>
      <Input name="query" label="Поиск" required />
      <Button type="submit">Найти</Button>
    </form>
  )
}
```

## Оформление

На общем контейнере задайте `data-style` и `data-theme`. Плотность наследуется от ближайшего контейнера с атрибутом `data-density`.

- Стили — `enterprise`, `minimal`, `material`, `soft`, `premium`.
- Темы — `light`, `graphite`, `oled`, `paper`.
- Плотность — `compact`, `regular`, `relaxed`.

По умолчанию используются `enterprise`, `light` и `regular`.

## Данные и события

- [Button](docs/Button.md) и [Select](docs/components/Select.md) используют свойства и события React.
- [DataGrid](docs/components/DataGrid.md) принимает записи с уникальными идентификаторами в `rows`. [TimeSeries](docs/components/TimeSeries.md) принимает два числовых ряда в `series`.
- [AccountBooking](docs/components/AccountBooking.md) и другие отраслевые композиции требуют `profile`. Для сохранения выбора между рендерами передавайте стабильные ссылки на массивы и объекты.
- [CheckoutFlow](docs/components/CheckoutFlow.md) принимает настройки скидки в `promotion`. Приложение обрабатывает команду `order` и отвечает за передачу заказа и оплату.

Составные компоненты с типом `PatternProps` создают содержимое внутри Shadow DOM в браузере. На сервере они возвращают пустой контейнер. Конкретный набор свойств указан в справочнике. `onChange` передаёт снимок локального состояния типа `Record<string, unknown>`. Для переходов и экспорта подключите обработчики `onNavigate` и `onExport`.
