# MunicipalPair

Record comparison / Urban services. `i` and `k2` select the objects to compare.

```tsx
import { MunicipalPair, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Municipal",
  type: "flow",
  name: "Urban services",
  ic: "pin-map",
  names: ["Lighting","Park","Sidewalk"],
  stages: ["Request","Work","Acceptance"],
  measure: "Claimants",
  unit: "people.",
  base: 34,
  verb: "Translate",
}

export const example = (
  <MunicipalPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
