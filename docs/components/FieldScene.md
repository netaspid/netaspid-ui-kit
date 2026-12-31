# FieldScene

Brigade route. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Transition component reads domain labels and records from profile.

```tsx
import { FieldScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Field', name: "On-site service", type: 'delivery',
  measure: "Distance", unit: "km", verb: "Direct",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Office", "Departure", "Object"],
  records: [
    { id: 'a', name: "Examination", amount: 12, stage: "Office", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Mounting", amount: 0, stage: "Departure", owner: 'B' },
  ],
}
export const example = <FieldScene profile={profile} />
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
