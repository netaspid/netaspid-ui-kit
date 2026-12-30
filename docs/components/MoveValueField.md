# MoveValueField

Baseline deviation / Relocations. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { MoveValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <MoveValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
