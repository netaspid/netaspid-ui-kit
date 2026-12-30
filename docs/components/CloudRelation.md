# CloudRelation

Related item / Cloud resources. `i` selects the current link.

```tsx
import { CloudRelation, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Cloud",
  type: "quota",
  name: "Cloud resources",
  ic: "cloud",
  names: ["Analytics","API","Archive"],
  stages: ["Plan","Booking","Appointed"],
  measure: "Memory",
  unit: "GB",
  base: 128,
  verb: "Highlight",
}

export const example = (
  <CloudRelation
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
