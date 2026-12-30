# TableThreshold

Threshold check / Restaurant. `vals.sum` sets the threshold for highlighting values.

```tsx
import { TableThreshold, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Table",
  type: "slots",
  name: "Restaurant",
  ic: "kitchen",
  names: ["Terrace","Table 2","The window"],
  stages: ["Open","Reserve","Booking"],
  measure: "Places",
  unit: "people.",
  base: 4,
  verb: "Take up",
}

export const example = (
  <TableThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
