# DatasetValueField

Baseline deviation / Data markup. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { DatasetValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <DatasetValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
