# LibraryStatusAction

Status action / Library. `i` selects the object. `x` marks completion.

```tsx
import { LibraryStatusAction, type DomainProfile } from 'netaspid-ui-kit'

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
  <LibraryStatusAction
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
