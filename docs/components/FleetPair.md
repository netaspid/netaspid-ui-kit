# FleetPair

Record comparison / Fleet management. `i` and `k2` select the objects to compare.

```tsx
import { FleetPair, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Fleet",
  type: "delivery",
  name: "Fleet management",
  ic: "route",
  names: ["Van 1","Automotive 54","Tractor 8"],
  stages: ["Garage","On the line","Returns"],
  measure: "Run",
  unit: "km",
  base: 185,
  verb: "Bring in",
}

export const example = (
  <FleetPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
