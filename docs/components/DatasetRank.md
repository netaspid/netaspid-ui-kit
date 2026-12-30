# DatasetRank

Ranking / Data markup. `x` toggles the sort direction.

```tsx
import { DatasetRank, type DomainProfile } from 'netaspid-ui-kit'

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
  <DatasetRank
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
