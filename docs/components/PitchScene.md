# PitchScene

Creativity testing. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Review component reads domain labels and records from profile.

```tsx
import { PitchScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Pitch', name: "Advertising agency", type: 'review',
  measure: "Coverage", unit: "k.", verb: "Accept",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Idea", "Customer", "Done"],
  records: [
    { id: 'a', name: "Campaign", amount: 12, stage: "Idea", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Creative", amount: 0, stage: "Customer", owner: 'B' },
  ],
}
export const example = <PitchScene profile={profile} checks={["Name", "Amount"]} />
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
