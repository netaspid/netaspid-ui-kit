# StudioScene

Rental of a film room. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Schedule component reads domain labels and records from profile.

```tsx
import { StudioScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Studio', name: "Photo studios", type: 'slots',
  measure: "Rentals", unit: "₽", verb: "Book",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Open", "Request", "Booking"],
  records: [
    { id: 'a', name: "Cyclorama", amount: 12, stage: "Open", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Loft", amount: 0, stage: "Request", owner: 'B' },
  ],
}
export const example = <StudioScene profile={profile} />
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
