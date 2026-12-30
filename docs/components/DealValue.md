# DealValue

Amount of transaction. `vals` holds the current input values.

```tsx
import { DealValue } from 'netaspid-ui-kit'

export const example = (
  <DealValue
    label={"Proposal"}
    options={["620000","₽"]}
    onChange={state => console.log(state)}
  />
)
```
