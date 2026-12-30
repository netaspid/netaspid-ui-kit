# DatasetPair

Record comparison / Data markup. `i` and `k2` select the objects to compare.

```tsx
import { DatasetPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <DatasetPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
