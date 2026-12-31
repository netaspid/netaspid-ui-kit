# StudioValueField

Baseline deviation / Photo studios. Replace i with the record ID in activeId and use the typed detail field for the edited value. The ValueField component reads domain labels and records from profile.

```tsx
import { StudioValueField, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Studio', name: "Photo studios", type: 'slots',
  measure: "Rentals", unit: "₽", verb: "Book",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Open", "Request", "Booking"],
  records: [
    { id: 'a', name: "Cyclorama", amount: 12, stage: "Open", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Loft", amount: 0, stage: "Request", owner: 'B' },
  ],
}
export const example = <StudioValueField profile={profile} onChange={change => console.log(change.activeId, change.detail)} />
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
