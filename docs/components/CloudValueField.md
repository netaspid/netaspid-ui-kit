# CloudValueField

Baseline deviation / Cloud resources. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { CloudValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <CloudValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
