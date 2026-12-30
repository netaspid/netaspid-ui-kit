# CloudLookup

Item lookup / Cloud resources. `i` selects an object and its value.

```tsx
import { CloudLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <CloudLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
