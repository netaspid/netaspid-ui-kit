# TaxSelector

A bet on a model. `onChange` reports the selected index in `i`.

```tsx
import { TaxSelector } from 'netaspid-ui-kit'

export const example = (
  <TaxSelector
    label={"Allowance"}
    options={["0 %","5 %","10 %","15 %"]}
    onChange={state => console.log(state)}
  />
)
```
