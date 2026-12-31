# DesignScene

Review of the drawings. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Review component reads domain labels and records from profile.

```tsx
import { DesignScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Design', name: "Designing", type: 'review',
  measure: "Leafs", unit: "pcs.", verb: "Agree",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Sketch", "Review", "Approved"],
  records: [
    { id: 'a', name: "Plan", amount: 12, stage: "Sketch", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Facade", amount: 0, stage: "Review", owner: 'B' },
  ],
}
export const example = <DesignScene profile={profile} checks={["Name", "Amount"]} />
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
