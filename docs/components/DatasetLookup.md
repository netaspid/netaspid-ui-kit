# DatasetLookup

Item lookup / Data markup. `i` selects an object and its value.

```tsx
import { DatasetLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <DatasetLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
