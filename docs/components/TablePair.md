# TablePair

Record comparison / Restaurant. `i` and `k2` select the objects to compare.

```tsx
import { TablePair, type DomainProfile } from 'netaspid-ui-kit'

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
  <TablePair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
