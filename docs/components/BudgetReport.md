# BudgetReport

Export report / Budget planning. Replace i with the record ID in activeId and use the typed detail field for the edited value. The Report component reads domain labels and records from profile.

```tsx
import { BudgetReport, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Budget', name: "Budget planning", type: 'quota',
  measure: "Expenditure", unit: "k ₽", verb: "Highlight",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Plan", "Reserve", "Highlighted"],
  records: [
    { id: 'a', name: "Marketing", amount: 12, stage: "Plan", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Development", amount: 0, stage: "Reserve", owner: 'B' },
  ],
}
export const example = <BudgetReport profile={profile} onExport={file => console.log(file.content)} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<"values" \| "records" \| "stages">>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<"values" \| "records" \| "stages">` |
| `defaultValue` | Optional | `ControlState<"values" \| "records" \| "stages">` |
| `onChange` | Optional | `((next: ControlState<"values" \| "records" \| "stages">) => void)` |
| `onExport` | Optional | `((file: ExportFile) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
