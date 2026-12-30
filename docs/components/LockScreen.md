# LockScreen

Lock screen. `onChange` reports the local control state.

```tsx
import { LockScreen } from 'netaspid-ui-kit'

export const example = (
  <LockScreen
    label={"Time code"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
