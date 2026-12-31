# CourseWeekdayPicker

Recurrence / Online learning. Replace i with the record ID in activeId and use the typed detail field for the edited value. The WeekdayPicker component reads domain labels and records from profile.

```tsx
import { CourseWeekdayPicker, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Course', name: "Online learning", type: 'slots',
  measure: "Group", unit: "people.", verb: "Enroll",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Set", "Review", "Recording"],
  records: [
    { id: 'a', name: "Design", amount: 12, stage: "Set", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Analytics", amount: 0, stage: "Review", owner: 'B' },
  ],
}
export const example = <CourseWeekdayPicker profile={profile} onNavigate={target => console.log(target)} onChange={change => console.log(change.activeId, change.detail)} />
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
