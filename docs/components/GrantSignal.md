# GrantSignal

Analytics dashboard / Grants. `i` selects the object and `k` selects the chart mode.

```tsx
import { GrantSignal, type DomainProfile } from 'netaspid-ui-kit'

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
  <GrantSignal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
