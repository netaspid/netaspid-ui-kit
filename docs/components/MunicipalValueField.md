# MunicipalValueField

Baseline deviation / Urban services. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { MunicipalValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <MunicipalValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
