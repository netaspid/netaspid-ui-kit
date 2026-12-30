# DesktopShell

OS desktop. `onChange` reports `d`, `opened`, `mode`, `menu`, `tray`, `wifi`, `brightness`, `entry`, `read`.

```tsx
import { DesktopShell } from 'netaspid-ui-kit'

export const example = (
  <DesktopShell
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
