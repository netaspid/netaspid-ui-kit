# DesignValueField

Baseline deviation / Designing. Replace i with the record ID in activeId and use the typed detail field for the edited value. The ValueField component reads domain labels and records from profile.

```tsx
import { DesignValueField, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Design', name: "Designing", type: 'review',
  measure: "Leafs", unit: "pcs.", verb: "Agree",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Sketch", "Review", "Approved"],
  records: [
    { id: 'a', name: "Plan", amount: 12, stage: "Sketch", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Facade", amount: 0, stage: "Review", owner: 'B' },
  ],
}
export const example = <DesignValueField profile={profile} onChange={change => console.log(change.activeId, change.detail)} />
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
