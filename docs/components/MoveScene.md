# MoveScene

Transport of property. `ix` selects the object. `track` records actions and `done` marks completion.

```tsx
import { MoveScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Move",
  type: "delivery",
  name: "Relocations",
  ic: "box-stack",
  names: ["Apartment","Studio","Office"],
  stages: ["Packaging","Transportation","Acceptance"],
  measure: "Volume",
  unit: "m³",
  base: 24,
  verb: "Complete the stage",
}

export const example = (
  <MoveScene
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.ix, state.track)}
  />
)
```
