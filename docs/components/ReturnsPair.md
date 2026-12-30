# ReturnsPair

Record comparison / Reverse logistics. `i` and `k2` select the objects to compare.

```tsx
import { ReturnsPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <ReturnsPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
