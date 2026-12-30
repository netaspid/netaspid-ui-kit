# BatteryRuntime

Remnant charge. `vals` holds the current input values.

```tsx
import { BatteryRuntime } from 'netaspid-ui-kit'

export const example = (
  <BatteryRuntime
    label={"UPS"}
    options={["77","%"]}
    onChange={state => console.log(state)}
  />
)
```
