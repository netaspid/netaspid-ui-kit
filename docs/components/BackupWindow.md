# BackupWindow

Copy window. `onChange` reports the local control state.

```tsx
import { BackupWindow } from 'netaspid-ui-kit'

export const example = (
  <BackupWindow
    label={"December 2026"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
