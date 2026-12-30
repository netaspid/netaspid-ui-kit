# DatasetRule

Selection rule / Data markup. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { DatasetRule, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Dataset",
  type: "review",
  name: "Data markup",
  ic: "layers",
  names: ["Images","Texts","Audio"],
  stages: ["Raw materials","Markings","Accepted"],
  measure: "Examples",
  unit: "pcs.",
  base: 1800,
  verb: "Accept",
}

export const example = (
  <DatasetRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
