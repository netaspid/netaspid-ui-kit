# LibraryIdentity

Item details / Library. `i` selects the visible object card.

```tsx
import { LibraryIdentity, type DomainProfile } from 'netaspid-ui-kit'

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
  <LibraryIdentity
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
