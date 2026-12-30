# PaymentPicker

Payment method. `onChange` reports the selected index in `i`.

```tsx
import { PaymentPicker } from 'netaspid-ui-kit'

export const example = (
  <PaymentPicker
    label={"Payment"}
    options={["Card","In receipt"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
