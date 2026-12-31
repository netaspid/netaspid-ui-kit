# RepairValueField

Baseline deviation / Repair of machinery. Replace i with the record ID in activeId and use the typed detail field for the edited value. The ValueField component reads domain labels and records from profile.

```tsx
import { RepairValueField, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Repair', name: "Repair of machinery", type: 'flow',
  measure: "Labour costs", unit: "h", verb: "Pass it on",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Examination", "Repairs", "Pickup"],
  records: [
    { id: 'a', name: "Laptop", amount: 12, stage: "Examination", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Tablet", amount: 0, stage: "Repairs", owner: 'B' },
  ],
}
export const example = <RepairValueField profile={profile} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<number \| null>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<number \| null>` |
| `defaultValue` | Optional | `ControlState<number \| null>` |
| `onChange` | Optional | `((next: ControlState<number \| null>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
