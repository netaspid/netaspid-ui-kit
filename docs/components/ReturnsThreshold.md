# ReturnsThreshold

Threshold check / Reverse logistics. `vals.sum` sets the threshold for highlighting values.

```tsx
import { ReturnsThreshold, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Returns",
  type: "delivery",
  name: "Reverse logistics",
  ic: "undo",
  names: ["Request 10","Talon 80","Order 12"],
  stages: ["Reception","Examination","Returns"],
  measure: "Sum",
  unit: "₽",
  base: 6580,
  verb: "Bring in",
}

export const example = (
  <ReturnsThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
