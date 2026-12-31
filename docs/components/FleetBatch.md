# FleetBatch

Batch operation / Fleet management. Replace i with the record ID in activeId and use the typed detail field for the edited value. The Batch component reads domain labels and records from profile.

```tsx
import { FleetBatch, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Fleet', name: "Fleet management", type: 'delivery',
  measure: "Run", unit: "km", verb: "Bring in",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Garage", "On the line", "Returns"],
  records: [
    { id: 'a', name: "Van 1", amount: 12, stage: "Garage", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Automotive 54", amount: 0, stage: "On the line", owner: 'B' },
  ],
}
export const example = <FleetBatch profile={profile} onApply={ids => console.log(ids)} onChange={change => console.log(change.activeId, change.detail)} />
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
