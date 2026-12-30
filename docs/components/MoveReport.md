# MoveReport

Export report / Relocations. `k` selects the report fields. `onExport` receives a JSON file.

```tsx
import { MoveReport, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Move",
  type: "delivery",
  name: "Relocations",
  ic: "box-stack",
  names: ["Apartment","Studio","Office"],
  stages: ["Packaging","Transportation","Acceptance"],
  measure: "Volume",
  unit: "m³",
  base: 24,
  verb: "Complete the stage",
}

export const example = (
  <MoveReport
    profile={profile}
    onAction={command => console.log(command)}
    onExport={file => console.log(file.name, file.type, file.content)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
