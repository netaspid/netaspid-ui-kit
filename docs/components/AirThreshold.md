# AirThreshold

Threshold check / Air quality. `vals.sum` sets the threshold for highlighting values.

```tsx
import { AirThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <AirThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
