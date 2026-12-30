# AirStatusAction

Status action / Air quality. `i` selects the object. `x` marks completion.

```tsx
import { AirStatusAction, type DomainProfile } from 'netaspid-ui-kit'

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
  <AirStatusAction
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
