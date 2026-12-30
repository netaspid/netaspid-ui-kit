# AuthorRule

Selection rule / Publisher. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { AuthorRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <AuthorRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
