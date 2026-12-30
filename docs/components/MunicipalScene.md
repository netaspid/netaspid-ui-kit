# MunicipalScene

Processing of the city application. `ix` selects the object. `track` records actions and `done` marks completion.

```tsx
import { MunicipalScene, type DomainProfile } from 'netaspid-ui-kit'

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
  <MunicipalScene
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.ix, state.track)}
  />
)
```
