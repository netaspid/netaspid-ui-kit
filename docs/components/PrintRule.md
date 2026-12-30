# PrintRule

Selection rule / Printing. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { PrintRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <PrintRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
