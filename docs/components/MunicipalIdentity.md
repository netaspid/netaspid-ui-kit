# MunicipalIdentity

Item details / Urban services. `i` selects the visible object card.

```tsx
import { MunicipalIdentity, type DomainProfile } from 'netaspid-ui-kit'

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
  <MunicipalIdentity
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
