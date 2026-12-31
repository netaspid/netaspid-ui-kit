# ExpenseRule

Selection rule / Advance reports. Replace i with the record ID in activeId and use the typed detail field for the edited value. The Rule component reads domain labels and records from profile.

```tsx
import { ExpenseRule, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Expense', name: "Advance reports", type: 'review',
  measure: "Expenditure", unit: "₽", verb: "Accept",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Filed", "Bridging", "Accepted"],
  records: [
    { id: 'a', name: "Passage", amount: 12, stage: "Filed", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Hotel", amount: 0, stage: "Bridging", owner: 'B' },
  ],
}
export const example = <ExpenseRule profile={profile} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<{ limit: number; maximum: boolean; }>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<{ limit: number; maximum: boolean; }>` |
| `defaultValue` | Optional | `ControlState<{ limit: number; maximum: boolean; }>` |
| `onChange` | Optional | `((next: ControlState<{ limit: number; maximum: boolean; }>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
