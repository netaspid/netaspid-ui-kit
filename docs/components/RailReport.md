# RailReport

Export report / The railway. `k` selects the report fields. `onExport` receives a JSON file.

```tsx
import { RailReport, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Rail",
  type: "delivery",
  name: "The railway",
  ic: "rail",
  names: ["Composition 36","Wagon 12","Wagon 34"],
  stages: ["Depot","Distillation","Station"],
  measure: "Pathway",
  unit: "km",
  base: 410,
  verb: "Move forward",
}

export const example = (
  <RailReport
    profile={profile}
    onAction={command => console.log(command)}
    onExport={file => console.log(file.name, file.type, file.content)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
