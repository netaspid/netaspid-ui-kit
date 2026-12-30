# PrintLookup

Item lookup / Printing. `i` selects an object and its value.

```tsx
import { PrintLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <PrintLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
