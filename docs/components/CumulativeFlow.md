# CumulativeFlow

Accumulated flow. `i` selects the period.

```tsx
import { CumulativeFlow } from 'netaspid-ui-kit'

export const example = (
  <CumulativeFlow
    label={"Queue"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
