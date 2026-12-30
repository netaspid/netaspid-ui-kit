# DesktopIcon

Desktop badge. `onAction` reports the command. `x` tracks activation.

```tsx
import { DesktopIcon } from 'netaspid-ui-kit'

export const example = (
  <DesktopIcon
    label={"Documents"}
    options={["folder"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
