# MeetScene

Armour for negotiation. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Schedule component reads domain labels and records from profile.

```tsx
import { MeetScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Meet', name: "Negotiating", type: 'slots',
  measure: "Capacity", unit: "people.", verb: "Book",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Available", "In reserve", "Booked"],
  records: [
    { id: 'a', name: "Sphere", amount: 12, stage: "Available", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Hall 2", amount: 0, stage: "In reserve", owner: 'B' },
  ],
}
export const example = <MeetScene profile={profile} />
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
