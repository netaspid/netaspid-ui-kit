# DatasetSignal

Analytics dashboard / Data markup. `i` selects the object and `k` selects the chart mode.

```tsx
import { DatasetSignal, type DomainProfile } from 'netaspid-ui-kit'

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
  <DatasetSignal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
