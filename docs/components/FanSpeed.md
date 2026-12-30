# FanSpeed

Fan speed. `vals` holds the current input values.

```tsx
import { FanSpeed } from 'netaspid-ui-kit'

export const example = (
  <FanSpeed
    label={"Cooling"}
    options={["62","%"]}
    onChange={state => console.log(state)}
  />
)
```
