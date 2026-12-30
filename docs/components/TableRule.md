# TableRule

Selection rule / Restaurant. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { TableRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <TableRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
