# RailDragHandle

Stops / The railway. Replace i with the record ID in activeId and use the typed detail field for the edited value. The OrderQueue component reads domain labels and records from profile.

```tsx
import { RailDragHandle, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Rail', name: "The railway", type: 'delivery',
  measure: "Pathway", unit: "km", verb: "Move forward",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Depot", "Distillation", "Station"],
  records: [
    { id: 'a', name: "Composition 36", amount: 12, stage: "Depot", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Wagon 12", amount: 0, stage: "Distillation", owner: 'B' },
  ],
}
export const example = <RailDragHandle profile={profile} options={["Composition 36", "Wagon 12", "Wagon 34"]} onNavigate={target => console.log(target)} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `options` | Optional | `readonly string[]` |
| `onNavigate` | Optional | `((destination: string) => void)` |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<readonly string[]>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<readonly string[]>` |
| `defaultValue` | Optional | `ControlState<readonly string[]>` |
| `onChange` | Optional | `((next: ControlState<readonly string[]>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
