# DiscountApproval

Harmonization of the discount. `onAction` reports the command. `x` tracks activation.

```tsx
import { DiscountApproval } from 'netaspid-ui-kit'

export const example = (
  <DiscountApproval
    label={"Confirm 8 %"}
    options={["approval"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
