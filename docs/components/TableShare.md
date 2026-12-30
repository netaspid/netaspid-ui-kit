# TableShare

Metric breakdown / Restaurant. `i` selects the object whose share appears as a percentage.

```tsx
import { TableShare, type DomainProfile } from 'netaspid-ui-kit'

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
  <TableShare
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
