# PolicyScene

Verification of the application. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Review component reads domain labels and records from profile.

```tsx
import { PolicyScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Policy', name: "Insurance", type: 'review',
  measure: "Cost", unit: "₽", verb: "Agree",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Request", "Review", "Accepted"],
  records: [
    { id: 'a', name: "Polis 12", amount: 12, stage: "Request", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Polis 50", amount: 0, stage: "Review", owner: 'B' },
  ],
}
export const example = <PolicyScene profile={profile} checks={["Name", "Amount"]} />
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
