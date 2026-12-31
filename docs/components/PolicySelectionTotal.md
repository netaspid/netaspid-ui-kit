# PolicySelectionTotal

Selection total / Insurance. Replace i with the record ID in activeId and use the typed detail field for the edited value. The SelectionTotal component reads domain labels and records from profile.

```tsx
import { PolicySelectionTotal, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Policy', name: "Insurance", type: 'review',
  measure: "Cost", unit: "₽", verb: "Agree",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Request", "Review", "Accepted"],
  records: [
    { id: 'a', name: "Polis 12", amount: 12, stage: "Request", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Polis 50", amount: 0, stage: "Review", owner: 'B' },
  ],
}
export const example = <PolicySelectionTotal profile={profile} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<readonly string[]>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<readonly string[]>` |
| `defaultValue` | Optional | `ControlState<readonly string[]>` |
| `onChange` | Optional | `((next: ControlState<readonly string[]>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
