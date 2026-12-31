# FieldStageFacet

Stage filter / On-site service. Replace i with the record ID in activeId and use the typed detail field for the edited value. The StageFacet component reads domain labels and records from profile.

```tsx
import { FieldStageFacet, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Field', name: "On-site service", type: 'delivery',
  measure: "Distance", unit: "km", verb: "Direct",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Office", "Departure", "Object"],
  records: [
    { id: 'a', name: "Examination", amount: 12, stage: "Office", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Mounting", amount: 0, stage: "Departure", owner: 'B' },
  ],
}
export const example = <FieldStageFacet profile={profile} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<string>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<string>` |
| `defaultValue` | Optional | `ControlState<string>` |
| `onChange` | Optional | `((next: ControlState<string>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
