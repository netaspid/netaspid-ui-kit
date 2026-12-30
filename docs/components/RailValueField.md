# RailValueField

Baseline deviation / The railway. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { RailValueField, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Rail",
  type: "delivery",
  name: "The railway",
  ic: "rail",
  names: ["Composition 36","Wagon 12","Wagon 34"],
  stages: ["Depot","Distillation","Station"],
  measure: "Pathway",
  unit: "km",
  base: 410,
  verb: "Move forward",
}

export const example = (
  <RailValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
