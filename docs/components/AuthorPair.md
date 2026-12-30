# AuthorPair

Record comparison / Publisher. `i` and `k2` select the objects to compare.

```tsx
import { AuthorPair, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Author",
  type: "review",
  name: "Publisher",
  ic: "book",
  names: ["Head 2","Introduction","Index"],
  stages: ["Manuscript","Bridging","Seal"],
  measure: "Volume",
  unit: "strap.",
  base: 69,
  verb: "Agree",
}

export const example = (
  <AuthorPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
