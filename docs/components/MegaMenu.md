# MegaMenu

Megamenu. `onNavigate` receives the destination identifier.

```tsx
import { MegaMenu } from 'netaspid-ui-kit'

export const example = (
  <MegaMenu
    onAction={command => console.log(command)}
    onNavigate={target => console.log(target)}
  />
)
```
