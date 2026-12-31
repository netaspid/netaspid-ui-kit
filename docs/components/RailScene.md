# RailScene

Flight through stations. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Transition component reads domain labels and records from profile.

```tsx
import { RailScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Rail', name: "The railway", type: 'delivery',
  measure: "Pathway", unit: "km", verb: "Move forward",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Depot", "Distillation", "Station"],
  records: [
    { id: 'a', name: "Composition 36", amount: 12, stage: "Depot", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Wagon 12", amount: 0, stage: "Distillation", owner: 'B' },
  ],
}
export const example = <RailScene profile={profile} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `profile` | Required | `DomainProfile` |
| `defaultActiveId` | Optional | `string` |
| `onSelect` | Optional | `((id: string) => void)` |
| `value` | Optional | `WorkflowState` |
| `defaultValue` | Optional | `WorkflowState` |
| `onChange` | Optional | `((next: WorkflowState) => void)` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
