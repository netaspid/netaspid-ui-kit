# SprintSelectionTotal

Selection total / Team resources. `set` lists the objects included in the total.

```tsx
import { SprintSelectionTotal, type DomainProfile } from 'netaspid-ui-kit'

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
  <SprintSelectionTotal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
