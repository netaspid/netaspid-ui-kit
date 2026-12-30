# BuildValueField

Baseline deviation / Assembling systems. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { BuildValueField, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Build",
  type: "watch",
  name: "Assembling systems",
  ic: "terminal",
  names: ["Tests","Linter","Assembly"],
  stages: ["Staffed","Signal","Verified"],
  measure: "Time",
  unit: "s",
  base: 192,
  verb: "Mark",
}

export const example = (
  <BuildValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
