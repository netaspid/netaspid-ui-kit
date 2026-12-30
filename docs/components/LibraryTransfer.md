# LibraryTransfer

Ownership transfer / Library. `x` marks transfer to the next owner.

```tsx
import { LibraryTransfer, type DomainProfile } from 'netaspid-ui-kit'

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
  <LibraryTransfer
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
