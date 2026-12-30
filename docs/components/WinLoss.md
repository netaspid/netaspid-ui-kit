# WinLoss

Victories and defeats. `i` selects the period.

```tsx
import { WinLoss } from 'netaspid-ui-kit'

export const example = (
  <WinLoss
    label={"Sessions"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
