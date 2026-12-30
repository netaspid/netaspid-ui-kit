# ContentValueField

Baseline deviation / Editorial. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { ContentValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <ContentValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
