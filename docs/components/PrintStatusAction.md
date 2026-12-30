# PrintStatusAction

Status action / Printing. `i` selects the object. `x` marks completion.

```tsx
import { PrintStatusAction, type DomainProfile } from 'netaspid-ui-kit'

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
  <PrintStatusAction
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
