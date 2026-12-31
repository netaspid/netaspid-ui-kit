# TowerValueField

Baseline deviation / Telecom. Replace i with the record ID in activeId and use the typed detail field for the edited value. The ValueField component reads domain labels and records from profile.

```tsx
import { TowerValueField, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Tower', name: "Telecom", type: 'watch',
  measure: "Delay", unit: "ms", verb: "Accept",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Norma", "Signal", "Verified"],
  records: [
    { id: 'a', name: "Point 8", amount: 12, stage: "Norma", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Sector A", amount: 0, stage: "Signal", owner: 'B' },
  ],
}
export const example = <TowerValueField profile={profile} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<number \| null>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<number \| null>` |
| `defaultValue` | Optional | `ControlState<number \| null>` |
| `onChange` | Optional | `((next: ControlState<number \| null>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
