# LibraryRule

Selection rule / Library. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { LibraryRule, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Library",
  type: "quota",
  name: "Library",
  ic: "book",
  names: ["Prose","History","Science"],
  stages: ["At the foundation","Booking","Issued"],
  measure: "Circulation",
  unit: "effect.",
  base: 45,
  verb: "Issue",
}

export const example = (
  <LibraryRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
