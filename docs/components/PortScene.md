# PortScene

Transshipment. `ix` selects the object. `track` records actions and `done` marks completion.

```tsx
import { PortScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Port",
  type: "delivery",
  name: "Maritime logistics",
  ic: "anchor",
  names: ["Board 15","Pier 7","Doc 2"],
  stages: ["Reid","Pier","Warehouse"],
  measure: "Cargo",
  unit: "tha",
  base: 250,
  verb: "Move it",
}

export const example = (
  <PortScene
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.ix, state.track)}
  />
)
```
