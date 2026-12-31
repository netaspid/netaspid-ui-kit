# SalonSelectionTotal

Selection total / Salons and services. Replace i with the record ID in activeId and use the typed detail field for the edited value. The SelectionTotal component reads domain labels and records from profile.

```tsx
import { SalonSelectionTotal, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Salon', name: "Salons and services", type: 'slots',
  measure: "Sessions", unit: "min", verb: "Write down",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["New", "Clarification", "Recorded"],
  records: [
    { id: 'a', name: "Haircut", amount: 12, stage: "New", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Laying", amount: 0, stage: "Clarification", owner: 'B' },
  ],
}
export const example = <SalonSelectionTotal profile={profile} onChange={change => console.log(change.activeId, change.detail)} />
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
