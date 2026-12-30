# AuthorThreshold

Threshold check / Publisher. `vals.sum` sets the threshold for highlighting values.

```tsx
import { AuthorThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <AuthorThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
