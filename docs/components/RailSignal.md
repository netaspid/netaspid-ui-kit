# RailSignal

Analytics dashboard / The railway. `i` selects the object and `k` selects the chart mode.

```tsx
import { RailSignal, type DomainProfile } from 'netaspid-ui-kit'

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
  <RailSignal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
