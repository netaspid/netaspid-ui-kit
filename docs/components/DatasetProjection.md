# DatasetProjection

Period forecast / Data markup. Replace i with the record ID in activeId and use the typed detail field for the edited value. The Projection component reads domain labels and records from profile.

```tsx
import { DatasetProjection, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Dataset', name: "Data markup", type: 'review',
  measure: "Examples", unit: "pcs.", verb: "Accept",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Raw materials", "Markings", "Accepted"],
  records: [
    { id: 'a', name: "Images", amount: 12, stage: "Raw materials", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Texts", amount: 0, stage: "Markings", owner: 'B' },
  ],
}
export const example = <DatasetProjection profile={profile} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<number>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<number>` |
| `defaultValue` | Optional | `ControlState<number>` |
| `onChange` | Optional | `((next: ControlState<number>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
