# CloudPair

Record comparison / Cloud resources. `i` and `k2` select the objects to compare.

```tsx
import { CloudPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <CloudPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
