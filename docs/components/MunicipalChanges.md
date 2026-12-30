# MunicipalChanges

Change preview / Urban services. `x` marks a rejected change.

```tsx
import { MunicipalChanges, type DomainProfile } from 'netaspid-ui-kit'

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
  <MunicipalChanges
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
