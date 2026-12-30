# GrantPair

Record comparison / Grants. `i` and `k2` select the objects to compare.

```tsx
import { GrantPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <GrantPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
