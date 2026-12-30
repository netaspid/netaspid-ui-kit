# LibraryValueField

Baseline deviation / Library. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { LibraryValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <LibraryValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
