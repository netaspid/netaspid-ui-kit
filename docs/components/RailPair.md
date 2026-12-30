# RailPair

Record comparison / The railway. `i` and `k2` select the objects to compare.

```tsx
import { RailPair, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Rail",
  type: "delivery",
  name: "The railway",
  ic: "rail",
  names: ["Composition 36","Wagon 12","Wagon 34"],
  stages: ["Depot","Distillation","Station"],
  measure: "Pathway",
  unit: "km",
  base: 410,
  verb: "Move forward",
}

export const example = (
  <RailPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
