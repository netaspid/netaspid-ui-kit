# netaspid-ui-kit

React 19 components with TypeScript declarations, accessible controls, data views and SVG icons. The package exports browser styles and a separate Node ESM entry for server rendering.

## Install

```sh
npm install netaspid-ui-kit react@19 react-dom@19
```

## Edit an account

```tsx
import { useState } from 'react'
import { Account, Button, LocaleProvider } from 'netaspid-ui-kit'

export function Profile({ save }: { save: (account: {name: string, notifications: boolean}) => void }) {
  const [account, setAccount] = useState({ name: '', notifications: false })
  return (
    <LocaleProvider locale="en">
      <form data-style="minimal" data-theme="light" data-density="regular"
        onSubmit={event => { event.preventDefault(); save(account) }}>
        <Account value={account} onChange={setAccount} />
        <Button type="submit">Save changes</Button>
      </form>
    </LocaleProvider>
  )
}
```

Set data-style to enterprise, minimal, material, soft or premium. Set data-theme to light, graphite, oled or paper. Compact, regular and relaxed densities use lowercase values. For a themed application surface, use the CSS variables --ui-color-canvas and --ui-color-text for the page background and foreground.

Browser imports include the stylesheet. If your framework selects the Node entry, import netaspid-ui-kit/styles.css in its client entry. All public components render with React. No shadow root is required.

[Component reference](docs/README.md) · [Migration from 0.3.0](docs/migration.md) · [Localization](docs/localization.md) · [Changes](CHANGELOG.md)
