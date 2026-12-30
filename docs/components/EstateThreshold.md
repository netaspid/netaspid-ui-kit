# EstateThreshold

Threshold check / Real estate. `vals.sum` sets the threshold for highlighting values.

```tsx
import { EstateThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <EstateThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
