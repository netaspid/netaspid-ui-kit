# PrintBatch

Batch operation / Printing. `set` lists the selected indices and `x` confirms the operation.

```tsx
import { PrintBatch, type DomainProfile } from 'netaspid-ui-kit'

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
  <PrintBatch
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
