# CloudRule

Selection rule / Cloud resources. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { CloudRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <CloudRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
