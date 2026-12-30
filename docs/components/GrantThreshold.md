# GrantThreshold

Threshold check / Grants. `vals.sum` sets the threshold for highlighting values.

```tsx
import { GrantThreshold, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Grant",
  type: "review",
  name: "Grants",
  ic: "approval",
  names: ["City","Culture","Science"],
  stages: ["Questionnaire","Expert","Outcome"],
  measure: "Assessment",
  unit: "score.",
  base: 72,
  verb: "Confirm",
}

export const example = (
  <GrantThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
