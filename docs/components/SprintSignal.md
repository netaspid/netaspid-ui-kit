# SprintSignal

Analytics dashboard / Team resources. `i` selects the object and `k` selects the chart mode.

```tsx
import { SprintSignal, type DomainProfile } from 'netaspid-ui-kit'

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
  <SprintSignal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
