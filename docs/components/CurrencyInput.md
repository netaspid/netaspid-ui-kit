# CurrencyInput

The money field. `vals` holds the current input values.

```tsx
import { CurrencyInput } from 'netaspid-ui-kit'

export const example = (
  <CurrencyInput
    label={"Cost"}
    options={["2400","₽"]}
    onChange={state => console.log(state)}
  />
)
```
