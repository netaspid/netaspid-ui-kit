# AirShare

Metric breakdown / Air quality. `i` selects the object whose share appears as a percentage.

```tsx
import { AirShare, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Air",
  type: "watch",
  name: "Air quality",
  ic: "wind",
  names: ["Park","Centre","Plaza"],
  stages: ["Norma","Signal","Verified"],
  measure: "Index",
  unit: "units.",
  base: 54,
  verb: "Mark",
}

export const example = (
  <AirShare
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
