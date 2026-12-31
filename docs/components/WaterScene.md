# WaterScene

Flow control. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Monitor component reads domain labels and records from profile.

```tsx
import { WaterScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Water', name: "Water supply", type: 'watch',
  measure: "Expenditure", unit: "m³/h", verb: "Mark",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Norma", "Signal", "Verified"],
  records: [
    { id: 'a', name: "Entering 1", amount: 12, stage: "Norma", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Section 2", amount: 0, stage: "Signal", owner: 'B' },
  ],
}
export const example = <WaterScene profile={profile} threshold={10} />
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
| `threshold` | Optional | `number` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
