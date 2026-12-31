# CourseStageFacet

Stage filter / Online learning. Replace i with the record ID in activeId and use the typed detail field for the edited value. The StageFacet component reads domain labels and records from profile.

```tsx
import { CourseStageFacet, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Course', name: "Online learning", type: 'slots',
  measure: "Group", unit: "people.", verb: "Enroll",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Set", "Review", "Recording"],
  records: [
    { id: 'a', name: "Design", amount: 12, stage: "Set", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Analytics", amount: 0, stage: "Review", owner: 'B' },
  ],
}
export const example = <CourseStageFacet profile={profile} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<string>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<string>` |
| `defaultValue` | Optional | `ControlState<string>` |
| `onChange` | Optional | `((next: ControlState<string>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
