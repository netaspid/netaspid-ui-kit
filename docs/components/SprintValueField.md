# SprintValueField

Baseline deviation / Team resources. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { SprintValueField, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Sprint",
  type: "quota",
  name: "Team resources",
  ic: "board",
  names: ["Service","Portal","Terminal"],
  stages: ["Plan","Assessment","Taken"],
  measure: "Reserve",
  unit: "h",
  base: 72,
  verb: "Highlight",
}

export const example = (
  <SprintValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
