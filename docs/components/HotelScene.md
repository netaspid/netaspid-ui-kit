# HotelScene

Settlement plan. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Schedule component reads domain labels and records from profile.

```tsx
import { HotelScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Hotel', name: "Hotels", type: 'slots',
  measure: "Tariff", unit: "₽", verb: "Schedule a ride",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Preparing", "Verified", "Settlement"],
  records: [
    { id: 'a', name: "Number 12", amount: 12, stage: "Preparing", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Suite 3", amount: 0, stage: "Verified", owner: 'B' },
  ],
}
export const example = <HotelScene profile={profile} />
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
