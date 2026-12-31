# MoveValueField

Baseline deviation / Relocations. Replace i with the record ID in activeId and use the typed detail field for the edited value. The ValueField component reads domain labels and records from profile.

```tsx
import { MoveValueField, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Move', name: "Relocations", type: 'delivery',
  measure: "Volume", unit: "m³", verb: "Complete the stage",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Packaging", "Transportation", "Acceptance"],
  records: [
    { id: 'a', name: "Apartment", amount: 12, stage: "Packaging", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Studio", amount: 0, stage: "Transportation", owner: 'B' },
  ],
}
export const example = <MoveValueField profile={profile} onChange={change => console.log(change.activeId, change.detail)} />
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
