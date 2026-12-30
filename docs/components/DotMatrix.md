# DotMatrix

Point matrix. `i` selects the period.

```tsx
import { DotMatrix } from 'netaspid-ui-kit'

export const example = (
  <DotMatrix
    label={"Cohorts"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
