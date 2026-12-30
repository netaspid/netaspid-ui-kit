# MoveChecklist

Completeness check / Relocations. `set` holds the indices of checked objects.

```tsx
import { MoveChecklist, type DomainProfile } from 'netaspid-ui-kit'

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
  <MoveChecklist
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
