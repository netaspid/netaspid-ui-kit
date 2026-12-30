# PrintChanges

Change preview / Printing. `x` marks a rejected change.

```tsx
import { PrintChanges, type DomainProfile } from 'netaspid-ui-kit'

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
  <PrintChanges
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
