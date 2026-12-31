# FundScene

Distribution of contributions. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Allocate component reads domain labels and records from profile.

```tsx
import { FundScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Fund', name: "Charity", type: 'quota',
  measure: "Contributions", unit: "k ₽", verb: "Distribute",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Collection", "Request", "Fixed"],
  records: [
    { id: 'a', name: "Fund 1", amount: 12, stage: "Collection", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Equipment", amount: 0, stage: "Request", owner: 'B' },
  ],
}
export const example = <FundScene profile={profile} capacity={300} />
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
