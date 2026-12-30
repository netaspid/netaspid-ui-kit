# AirLookup

Item lookup / Air quality. `i` selects an object and its value.

```tsx
import { AirLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <AirLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
