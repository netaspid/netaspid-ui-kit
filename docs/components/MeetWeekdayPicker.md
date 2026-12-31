# MeetWeekdayPicker

Recurrence / Negotiating. Replace i with the record ID in activeId and use the typed detail field for the edited value. The WeekdayPicker component reads domain labels and records from profile.

```tsx
import { MeetWeekdayPicker, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Meet', name: "Negotiating", type: 'slots',
  measure: "Capacity", unit: "people.", verb: "Book",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Available", "In reserve", "Booked"],
  records: [
    { id: 'a', name: "Sphere", amount: 12, stage: "Available", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Hall 2", amount: 0, stage: "In reserve", owner: 'B' },
  ],
}
export const example = <MeetWeekdayPicker profile={profile} onNavigate={target => console.log(target)} onChange={change => console.log(change.activeId, change.detail)} />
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
