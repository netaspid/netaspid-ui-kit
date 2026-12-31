# HotelValueField

Baseline deviation / Hotels. Replace i with the record ID in activeId and use the typed detail field for the edited value. The ValueField component reads domain labels and records from profile.

```tsx
import { HotelValueField, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Hotel', name: "Hotels", type: 'slots',
  measure: "Tariff", unit: "₽", verb: "Schedule a ride",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Preparing", "Verified", "Settlement"],
  records: [
    { id: 'a', name: "Number 12", amount: 12, stage: "Preparing", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Suite 3", amount: 0, stage: "Verified", owner: 'B' },
  ],
}
export const example = <HotelValueField profile={profile} onChange={change => console.log(change.activeId, change.detail)} />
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
