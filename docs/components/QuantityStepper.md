# QuantityStepper

Step-by-step input. `onChange` reports the quantity in `q`.

```tsx
import { QuantityStepper } from 'netaspid-ui-kit'

export const example = (
  <QuantityStepper
    label={"Number of seats"}
    options={["users"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
