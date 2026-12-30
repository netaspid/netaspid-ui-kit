# ProvisioningForm

Allocation of resources. `vals` holds the current input values.

```tsx
import { ProvisioningForm } from 'netaspid-ui-kit'

export const example = (
  <ProvisioningForm
    label={"A new resource"}
    options={["Type","Volume","Create"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
