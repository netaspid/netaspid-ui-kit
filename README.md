# netaspid-ui-kit

Библиотека компонентов для React 19. В этой версии доступен [Button](docs/Button.md) с типами `ButtonProps`, `ButtonVariant` и `ButtonSize`.

## Подключение

В корне библиотеки выполните `npm ci`, `npm run build` и `npm pack`. В проекте приложения установите полученный архив командой `npm install /путь/к/netaspid-ui-kit-0.1.0.tgz`.

Импортируйте стили один раз в точке входа приложения. Компонент можно импортировать в любом файле TSX.

```tsx
import { Button } from 'netaspid-ui-kit'
import 'netaspid-ui-kit/styles.css'

export function App() {
  return <Button onClick={() => console.log('Сохранить')}>Сохранить</Button>
}
```

[Параметры, события, размеры и оформление](docs/Button.md)
