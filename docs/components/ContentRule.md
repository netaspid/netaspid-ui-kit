# ContentRule

Selection rule / Editorial. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { ContentRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <ContentRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
