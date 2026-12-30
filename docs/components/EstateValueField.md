# EstateValueField

Baseline deviation / Real estate. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { EstateValueField, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Estate",
  type: "flow",
  name: "Real estate",
  ic: "building",
  names: ["Studio 24","Lot 39","Home 12"],
  stages: ["Lead","Showdown","Booking"],
  measure: "Plaza",
  unit: "m²",
  base: 68,
  verb: "Translate",
}

export const example = (
  <EstateValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
