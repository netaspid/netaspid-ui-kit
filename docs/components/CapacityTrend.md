# CapacityTrend

Resource projection. `onChange` reports the local control state.

```tsx
import { CapacityTrend } from 'netaspid-ui-kit'

export const example = (
  <CapacityTrend
    label={"Playground"}
    options={["CPU","Memory","Disc"]}
    onChange={state => console.log(state)}
  />
)
```
