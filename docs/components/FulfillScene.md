# FulfillScene

Package in stock. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Transition component reads domain labels and records from profile.

```tsx
import { FulfillScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Fulfill', name: "Warehouse and equipment", type: 'delivery',
  measure: "Residue", unit: "pcs.", verb: "Process it",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Selection", "Assembly", "Shipping"],
  records: [
    { id: 'a', name: "Party 2", amount: 12, stage: "Selection", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Set 8", amount: 0, stage: "Assembly", owner: 'B' },
  ],
}
export const example = <FulfillScene profile={profile} />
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
