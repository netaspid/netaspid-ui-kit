# PrintValueField

Baseline deviation / Printing. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { PrintValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <PrintValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
