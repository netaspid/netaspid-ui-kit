# MediaScene

Showing plan. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Allocate component reads domain labels and records from profile.

```tsx
import { MediaScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Media', name: "Media planning", type: 'quota',
  measure: "Shows", unit: "k.", verb: "Place",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Draft", "Reserve", "In the plan"],
  records: [
    { id: 'a', name: "Video", amount: 12, stage: "Draft", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Articles", amount: 0, stage: "Reserve", owner: 'B' },
  ],
}
export const example = <MediaScene profile={profile} capacity={300} />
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
| `capacity` | Required | `number` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
