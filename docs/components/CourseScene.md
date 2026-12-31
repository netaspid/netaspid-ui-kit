# CourseScene

Recruitment of a group for the course. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Schedule component reads domain labels and records from profile.

```tsx
import { CourseScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Course', name: "Online learning", type: 'slots',
  measure: "Group", unit: "people.", verb: "Enroll",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Set", "Review", "Recording"],
  records: [
    { id: 'a', name: "Design", amount: 12, stage: "Set", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Analytics", amount: 0, stage: "Review", owner: 'B' },
  ],
}
export const example = <CourseScene profile={profile} />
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
