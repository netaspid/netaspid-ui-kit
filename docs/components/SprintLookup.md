# SprintLookup

Item lookup / Team resources. `i` selects an object and its value.

```tsx
import { SprintLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <SprintLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
