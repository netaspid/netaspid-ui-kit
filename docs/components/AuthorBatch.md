# AuthorBatch

Batch operation / Publisher. `set` lists the selected indices and `x` confirms the operation.

```tsx
import { AuthorBatch, type DomainProfile } from 'netaspid-ui-kit'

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
  <AuthorBatch
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
