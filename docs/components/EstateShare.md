# EstateShare

Metric breakdown / Real estate. `i` selects the object whose share appears as a percentage.

```tsx
import { EstateShare, type DomainProfile } from 'netaspid-ui-kit'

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
  <EstateShare
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
