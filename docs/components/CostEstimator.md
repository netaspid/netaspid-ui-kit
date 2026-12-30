# CostEstimator

Cost assessment. `vals` holds the current input values.

```tsx
import { CostEstimator } from 'netaspid-ui-kit'

export const example = (
  <CostEstimator
    label={"Shift price"}
    options={["8500","₽"]}
    onChange={state => console.log(state)}
  />
)
```
