# DatasetScene

Monitoring of markings. `ix` selects the object. `track` records actions and `done` marks completion.

```tsx
import { DatasetScene, type DomainProfile } from 'netaspid-ui-kit'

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
  <DatasetScene
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.ix, state.track)}
  />
)
```
