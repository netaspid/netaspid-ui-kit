# TableJournal

Route history / Restaurant. `i` selects the final stage shown in the history.

```tsx
import { TableJournal, type DomainProfile } from 'netaspid-ui-kit'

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
  <TableJournal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
