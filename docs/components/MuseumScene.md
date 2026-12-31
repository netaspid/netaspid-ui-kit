# MuseumScene

Recording. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Review component reads domain labels and records from profile.

```tsx
import { MuseumScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Museum', name: "Museum funds", type: 'review',
  measure: "Objects", unit: "units.", verb: "Accept",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Reception", "Description", "At the foundation"],
  records: [
    { id: 'a', name: "Sketch", amount: 12, stage: "Reception", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Sculpture", amount: 0, stage: "Description", owner: 'B' },
  ],
}
export const example = <MuseumScene profile={profile} checks={["Name", "Amount"]} />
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
| `checks` | Required | `readonly string[]` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
