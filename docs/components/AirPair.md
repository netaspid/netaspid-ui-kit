# AirPair

Record comparison / Air quality. `i` and `k2` select the objects to compare.

```tsx
import { AirPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <AirPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
