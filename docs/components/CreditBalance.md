# CreditBalance

Package balance. `vals` holds the current input values.

```tsx
import { CreditBalance } from 'netaspid-ui-kit'

export const example = (
  <CreditBalance
    label={"Residue"}
    options={["58","%"]}
    onChange={state => console.log(state)}
  />
)
```
