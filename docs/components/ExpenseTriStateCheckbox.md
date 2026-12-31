# ExpenseTriStateCheckbox

Review / Advance reports. Replace i with the record ID in activeId and use the typed detail field for the edited value. The TriStateCheckbox component reads domain labels and records from profile.

```tsx
import { ExpenseTriStateCheckbox, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Expense', name: "Advance reports", type: 'review',
  measure: "Expenditure", unit: "₽", verb: "Accept",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Filed", "Bridging", "Accepted"],
  records: [
    { id: 'a', name: "Passage", amount: 12, stage: "Filed", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Hotel", amount: 0, stage: "Bridging", owner: 'B' },
  ],
}
export const example = <ExpenseTriStateCheckbox profile={profile} onNavigate={target => console.log(target)} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `options` | Optional | `readonly string[]` |
| `onNavigate` | Optional | `((destination: string) => void)` |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<readonly string[]>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<readonly string[]>` |
| `defaultValue` | Optional | `ControlState<readonly string[]>` |
| `onChange` | Optional | `((next: ControlState<readonly string[]>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
