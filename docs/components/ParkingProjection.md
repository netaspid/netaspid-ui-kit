# ParkingProjection

Period forecast / Parking. Replace i with the record ID in activeId and use the typed detail field for the edited value. The Projection component reads domain labels and records from profile.

```tsx
import { ParkingProjection, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Parking', name: "Parking", type: 'watch',
  measure: "Places", unit: "pcs.", verb: "Accept",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Available", "Attention", "Verified"],
  records: [
    { id: 'a', name: "Floor 1", amount: 12, stage: "Available", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Section 3", amount: 0, stage: "Attention", owner: 'B' },
  ],
}
export const example = <ParkingProjection profile={profile} onChange={change => console.log(change.activeId, change.detail)} />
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
