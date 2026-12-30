# ContentPair

Record comparison / Editorial. `i` and `k2` select the objects to compare.

```tsx
import { ContentPair, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Content",
  type: "flow",
  name: "Editorial",
  ic: "book",
  names: ["Interview","Note","Longrid"],
  stages: ["Draft","Editing","Done"],
  measure: "Volume",
  unit: "wording",
  base: 820,
  verb: "Pass it on",
}

export const example = (
  <ContentPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
