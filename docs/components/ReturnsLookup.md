# ReturnsLookup

Item lookup / Reverse logistics. `i` selects an object and its value.

```tsx
import { ReturnsLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <ReturnsLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
