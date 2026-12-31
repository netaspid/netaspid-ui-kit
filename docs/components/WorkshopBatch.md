# WorkshopBatch

Batch operation / Production. Replace i with the record ID in activeId and use the typed detail field for the edited value. The Batch component reads domain labels and records from profile.

```tsx
import { WorkshopBatch, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Workshop', name: "Production", type: 'flow',
  measure: "Release", unit: "pcs.", verb: "Move forward",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Assembly", "Monitoring", "Release"],
  records: [
    { id: 'a', name: "Node A", amount: 12, stage: "Assembly", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Corps", amount: 0, stage: "Monitoring", owner: 'B' },
  ],
}
export const example = <WorkshopBatch profile={profile} onApply={ids => console.log(ids)} onChange={change => console.log(change.activeId, change.detail)} />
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
| `onApply` | Optional | `((ids: readonly string[]) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
