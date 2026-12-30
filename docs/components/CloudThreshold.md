# CloudThreshold

Threshold check / Cloud resources. `vals.sum` sets the threshold for highlighting values.

```tsx
import { CloudThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <CloudThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
