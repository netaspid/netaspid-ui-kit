# LibraryPair

Record comparison / Library. `i` and `k2` select the objects to compare.

```tsx
import { LibraryPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <LibraryPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
