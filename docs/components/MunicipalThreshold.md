# MunicipalThreshold

Threshold check / Urban services. `vals.sum` sets the threshold for highlighting values.

```tsx
import { MunicipalThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <MunicipalThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
