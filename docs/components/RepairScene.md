# RepairScene

Workshop acceptance. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Transition component reads domain labels and records from profile.

```tsx
import { RepairScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Repair', name: "Repair of machinery", type: 'flow',
  measure: "Labour costs", unit: "h", verb: "Pass it on",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Examination", "Repairs", "Pickup"],
  records: [
    { id: 'a', name: "Laptop", amount: 12, stage: "Examination", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Tablet", amount: 0, stage: "Repairs", owner: 'B' },
  ],
}
export const example = <RepairScene profile={profile} />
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
