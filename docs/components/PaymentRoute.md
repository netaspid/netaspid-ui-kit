# PaymentRoute

Translation scheme. `onChange` reports the local control state.

```tsx
import { PaymentRoute } from 'netaspid-ui-kit'

export const example = (
  <PaymentRoute
    label={"Translation"}
    options={["Source","Service","Account"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
