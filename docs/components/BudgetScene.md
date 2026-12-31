# BudgetScene

Distribution of funds. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Allocate component reads domain labels and records from profile.

```tsx
import { BudgetScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Budget', name: "Budget planning", type: 'quota',
  measure: "Expenditure", unit: "k ₽", verb: "Highlight",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Plan", "Reserve", "Highlighted"],
  records: [
    { id: 'a', name: "Marketing", amount: 12, stage: "Plan", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Development", amount: 0, stage: "Reserve", owner: 'B' },
  ],
}
export const example = <BudgetScene profile={profile} capacity={300} />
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
