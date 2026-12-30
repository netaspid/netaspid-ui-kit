# PercentInput

Percentage field. `vals` holds the current input values.

```tsx
import { PercentInput } from 'netaspid-ui-kit'

export const example = (
  <PercentInput
    label={"Share of expenditure"}
    options={["35","%"]}
    onChange={state => console.log(state)}
  />
)
```
