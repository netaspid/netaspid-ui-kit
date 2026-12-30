# AuthorValueField

Baseline deviation / Publisher. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { AuthorValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <AuthorValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
