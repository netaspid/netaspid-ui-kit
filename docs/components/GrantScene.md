# GrantScene

Review of the application. `ix` selects the object. `track` records actions and `done` marks completion.

```tsx
import { GrantScene, type DomainProfile } from 'netaspid-ui-kit'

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
  <GrantScene
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.ix, state.track)}
  />
)
```
