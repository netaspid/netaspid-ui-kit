# ReturnsValueField

Baseline deviation / Reverse logistics. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { ReturnsValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <ReturnsValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
