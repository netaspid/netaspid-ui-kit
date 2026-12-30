# LibraryLookup

Item lookup / Library. `i` selects an object and its value.

```tsx
import { LibraryLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <LibraryLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
