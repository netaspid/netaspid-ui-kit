# SprintPair

Record comparison / Team resources. `i` and `k2` select the objects to compare.

```tsx
import { SprintPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <SprintPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
