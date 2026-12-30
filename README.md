# netaspid-ui-kit

Библиотека интерфейсов для React 19 с типами TypeScript, 768 иконками и 2 579 компонентами. В [справочнике](docs/README.md) для каждого компонента есть пример TSX, параметры и описание результата.

## Установка

В проекте на React 19 установите архив нужной версии из [GitHub Releases](https://github.com/netaspid/netaspid-ui-kit/releases).

```sh
npm install https://github.com/netaspid/netaspid-ui-kit/releases/download/v0.1.0/netaspid-ui-kit-0.1.0.tgz
```

Чтобы попробовать экспериментальную версию, выберите выпуск с пометкой **Pre-release** и передайте ссылку на его файл `.tgz` в `npm install`. Чтобы вернуться к стабильной, повторите команду выше. Сохраните изменения `package.json` и `package-lock.json` в приложении.

Для локальной установки выполните в каталоге библиотеки `npm ci` и `npm pack`, затем в приложении выполните `npm install /путь/к/netaspid-ui-kit-0.1.0.tgz`.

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

## Выпуск версий

Оба вида релизов собираются из `master`. На чистой рабочей копии с сохранёнными изменениями выберите **одну** команду.

| Выпуск | Команда | Пример результата |
| --- | --- | --- |
| Исправление для стабильной версии | `npm version patch` | `0.1.0 → 0.1.1` |
| Первый эксперимент следующей минорной версии | `npm version preminor --preid=next` | `0.1.0 → 0.2.0-next.0` |
| Следующий эксперимент | `npm version prerelease --preid=next` | `0.2.0-next.0 → 0.2.0-next.1` |
| Стабильная версия после эксперимента | `npm version minor` | `0.2.0-next.1 → 0.2.0` |

`npm version` обновит версию, создаст коммит и тег. Отправьте текущую ветку и только тег этого выпуска. GitHub Actions соберёт архив и приложит его к GitHub Release.

```sh
git push --atomic origin master "v$(node -p "require('./package.json').version")"
```

### Публикация в npm

Владелец пакета может дополнительно опубликовать тот же архив в npm. Войдите через `npm login`, скачайте файл из соответствующего GitHub Release и выберите команду по версии.

```sh
# Стабильный выпуск
npm publish ./netaspid-ui-kit-0.1.0.tgz --access public --tag latest

# Пример для предварительного выпуска
npm publish ./netaspid-ui-kit-0.2.0-next.0.tgz --access public --tag next
```

После публикации соответствующих версий в npm приложение может переключаться между ними или установить конкретную версию.

```sh
npm install --save-exact netaspid-ui-kit@next
npm install --save-exact netaspid-ui-kit@latest
npm install --save-exact netaspid-ui-kit@0.1.0
```

## Лицензия

Код библиотеки распространяется по [MIT](LICENSE). Для шрифтов действуют отдельные лицензии [IBM Plex Sans](src/assets/fonts/ibm-plex-sans/OFL.txt) и [Montserrat](src/assets/fonts/montserrat/OFL.txt).
