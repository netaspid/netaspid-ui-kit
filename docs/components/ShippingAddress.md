# ShippingAddress

Address of receipt. `vals` holds the current input values.

```tsx
import { ShippingAddress } from 'netaspid-ui-kit'

export const example = (
  <ShippingAddress
    label={"Delivery"}
    options={["Lipetsk","Moscow","Tula"]}
    onChange={state => console.log(state)}
  />
)
```
