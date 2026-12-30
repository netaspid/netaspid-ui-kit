# GrantRule

Selection rule / Grants. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { GrantRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <GrantRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
