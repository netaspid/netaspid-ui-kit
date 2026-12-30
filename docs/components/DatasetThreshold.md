# DatasetThreshold

Threshold check / Data markup. `vals.sum` sets the threshold for highlighting values.

```tsx
import { DatasetThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <DatasetThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
