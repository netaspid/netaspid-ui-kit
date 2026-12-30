# PrintPair

Record comparison / Printing. `i` and `k2` select the objects to compare.

```tsx
import { PrintPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <PrintPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
