# DiskWear

Carrier wear and tear. `vals` holds the current input values.

```tsx
import { DiskWear } from 'netaspid-ui-kit'

export const example = (
  <DiskWear
    label={"Resource SSD"}
    options={["83","%"]}
    onChange={state => console.log(state)}
  />
)
```
