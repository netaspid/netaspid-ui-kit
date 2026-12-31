# CourierBatch

Batch operation / Courier delivery. Replace i with the record ID in activeId and use the typed detail field for the edited value. The Batch component reads domain labels and records from profile.

```tsx
import { CourierBatch, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Courier', name: "Courier delivery", type: 'delivery',
  measure: "Shoulder", unit: "km", verb: "Pass it on",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Item", "On the way", "Delivered"],
  records: [
    { id: 'a', name: "Order 508", amount: 12, stage: "Item", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Order 321", amount: 0, stage: "On the way", owner: 'B' },
  ],
}
export const example = <CourierBatch profile={profile} onApply={ids => console.log(ids)} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<readonly string[]>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<readonly string[]>` |
| `defaultValue` | Optional | `ControlState<readonly string[]>` |
| `onChange` | Optional | `((next: ControlState<readonly string[]>) => void)` |
| `onApply` | Optional | `((ids: readonly string[]) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
