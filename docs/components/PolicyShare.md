# PolicyShare

Metric breakdown / Insurance. `i` selects the object whose share appears as a percentage.

```tsx
import { PolicyShare, type DomainProfile } from 'netaspid-ui-kit'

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
  <PolicyShare
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
