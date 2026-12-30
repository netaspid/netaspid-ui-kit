# FieldScene

Brigade route. `ix` selects the object. `track` records actions and `done` marks completion.

```tsx
import { FieldScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Field",
  type: "delivery",
  name: "On-site service",
  ic: "map",
  names: ["Examination","Mounting","Bridging"],
  stages: ["Office","Departure","Object"],
  measure: "Distance",
  unit: "km",
  base: 26,
  verb: "Direct",
}

export const example = (
  <FieldScene
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.ix, state.track)}
  />
)
```
