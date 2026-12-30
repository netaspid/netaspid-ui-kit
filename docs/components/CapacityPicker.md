# CapacityPicker

Capacity. `onChange` reports the quantity in `q`.

```tsx
import { CapacityPicker } from 'netaspid-ui-kit'

export const example = (
  <CapacityPicker
    label={"Guests"}
    options={["users"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
