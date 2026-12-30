# PolicyValueField

Baseline deviation / Insurance. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { PolicyValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <PolicyValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
