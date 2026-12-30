# AddressInput

Composite address. `vals` holds the current input values.

```tsx
import { AddressInput } from 'netaspid-ui-kit'

export const example = (
  <AddressInput
    label={"Delivery"}
    options={["Lipetsk","Moscow","Kazan"]}
    onChange={state => console.log(state)}
  />
)
```
