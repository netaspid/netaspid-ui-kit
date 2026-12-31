# HotelBatch

Batch operation / Hotels. Replace i with the record ID in activeId and use the typed detail field for the edited value. The Batch component reads domain labels and records from profile.

```tsx
import { HotelBatch, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Hotel', name: "Hotels", type: 'slots',
  measure: "Tariff", unit: "₽", verb: "Schedule a ride",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Preparing", "Verified", "Settlement"],
  records: [
    { id: 'a', name: "Number 12", amount: 12, stage: "Preparing", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Suite 3", amount: 0, stage: "Verified", owner: 'B' },
  ],
}
export const example = <HotelBatch profile={profile} onApply={ids => console.log(ids)} onChange={change => console.log(change.activeId, change.detail)} />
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
