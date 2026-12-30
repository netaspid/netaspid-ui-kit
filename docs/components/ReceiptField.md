# ReceiptField

The amount of the check. `vals` holds the current input values.

```tsx
import { ReceiptField } from 'netaspid-ui-kit'

export const example = (
  <ReceiptField
    label={"Total"}
    options={["640","₽"]}
    onChange={state => console.log(state)}
  />
)
```
