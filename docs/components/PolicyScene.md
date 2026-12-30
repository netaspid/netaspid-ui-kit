# PolicyScene

Verification of the application. `ix` selects the object. `track` records actions and `done` marks completion.

```tsx
import { PolicyScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Policy",
  type: "review",
  name: "Insurance",
  ic: "shield",
  names: ["Polis 12","Polis 50","Polis 80"],
  stages: ["Request","Review","Accepted"],
  measure: "Cost",
  unit: "₽",
  base: 8200,
  verb: "Agree",
}

export const example = (
  <PolicyScene
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.ix, state.track)}
  />
)
```
