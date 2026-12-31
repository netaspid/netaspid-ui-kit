# LibraryScene

Pickup from the fund. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Allocate component reads domain labels and records from profile.

```tsx
import { LibraryScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Library', name: "Library", type: 'quota',
  measure: "Circulation", unit: "effect.", verb: "Issue",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["At the foundation", "Booking", "Issued"],
  records: [
    { id: 'a', name: "Prose", amount: 12, stage: "At the foundation", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "History", amount: 0, stage: "Booking", owner: 'B' },
  ],
}
export const example = <LibraryScene profile={profile} capacity={300} />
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
