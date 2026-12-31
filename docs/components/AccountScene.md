# AccountScene

Set limits. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Allocate component reads domain labels and records from profile.

```tsx
import { AccountScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Account', name: "Banking", type: 'quota',
  measure: "Limit", unit: "k ₽", verb: "Apply",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Request", "Review", "Completed"],
  records: [
    { id: 'a', name: "Expenses", amount: 12, stage: "Request", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Purchases", amount: 0, stage: "Review", owner: 'B' },
  ],
}
export const example = <AccountScene profile={profile} capacity={300} />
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
