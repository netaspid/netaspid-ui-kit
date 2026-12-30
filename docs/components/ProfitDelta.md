# ProfitDelta

Comparison of profits. `onChange` reports the local control state.

```tsx
import { ProfitDelta } from 'netaspid-ui-kit'

export const example = (
  <ProfitDelta
    label={"Period"}
    options={["Plan","Fact"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
