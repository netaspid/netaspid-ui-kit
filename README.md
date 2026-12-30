# netaspid-ui-kit

[![npm](https://img.shields.io/npm/v/netaspid-ui-kit?logo=npm)](https://www.npmjs.com/package/netaspid-ui-kit)
[![Release](https://img.shields.io/github/v/release/netaspid/netaspid-ui-kit?logo=github)](https://github.com/netaspid/netaspid-ui-kit/releases)
[![React 19](https://img.shields.io/badge/React-19-087ea4?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/types-included-3178c6?logo=typescript&logoColor=white)](src/index.ts)
[![MIT](https://img.shields.io/github/license/netaspid/netaspid-ui-kit)](LICENSE)

2,579 React components and 768 icons for forms, dashboards and data-heavy applications. Includes TypeScript declarations, five visual styles and four themes.

## Install

```sh
npm install netaspid-ui-kit
```

## Use

```tsx
import { Button, LocaleProvider } from 'netaspid-ui-kit'

export function App() {
  return (
    <LocaleProvider locale="en">
      <main data-style="minimal" data-theme="light">
        <Button type="submit">Save changes</Button>
      </main>
    </LocaleProvider>
  )
}
```

Browser imports include the stylesheet. English is the default locale. Composite views mount inside a shadow root in the browser. Server rendering supplies their host element.

[Components](docs/README.md) | [Localization](docs/localization.md) | [Publishing](.github/PUBLISHING.md)
