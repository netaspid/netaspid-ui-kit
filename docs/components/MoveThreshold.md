# MoveThreshold

Threshold check / Relocations. `vals.sum` sets the threshold for highlighting values.

```tsx
import { MoveThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <MoveThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
