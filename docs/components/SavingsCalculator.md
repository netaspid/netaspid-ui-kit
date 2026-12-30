# SavingsCalculator

Calculation of savings. `vals` holds the current input values.

```tsx
import { SavingsCalculator } from 'netaspid-ui-kit'

export const example = (
  <SavingsCalculator
    label={"Discount"}
    options={["25","%"]}
    onChange={state => console.log(state)}
  />
)
```
