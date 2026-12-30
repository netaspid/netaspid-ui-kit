# TableSelectionTotal

Selection total / Restaurant. `set` lists the objects included in the total.

```tsx
import { TableSelectionTotal, type DomainProfile } from 'netaspid-ui-kit'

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
  <TableSelectionTotal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
