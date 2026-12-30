# PrintThreshold

Threshold check / Printing. `vals.sum` sets the threshold for highlighting values.

```tsx
import { PrintThreshold, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Print",
  type: "flow",
  name: "Printing",
  ic: "article",
  names: ["Posters","Booklets","Postcards"],
  stages: ["Preparation","Seal","Pickup"],
  measure: "Circulation",
  unit: "pcs.",
  base: 700,
  verb: "Translate",
}

export const example = (
  <PrintThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
