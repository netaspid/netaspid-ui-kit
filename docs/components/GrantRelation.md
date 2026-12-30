# GrantRelation

Related item / Grants. `i` selects the current link.

```tsx
import { GrantRelation, type DomainProfile } from 'netaspid-ui-kit'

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
  <GrantRelation
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
