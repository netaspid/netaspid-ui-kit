# GrantValueField

Baseline deviation / Grants. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { GrantValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <GrantValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
