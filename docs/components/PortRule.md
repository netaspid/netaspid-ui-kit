# PortRule

Selection rule / Maritime logistics. Replace i with the record ID in activeId and use the typed detail field for the edited value. The Rule component reads domain labels and records from profile.

```tsx
import { PortRule, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Port', name: "Maritime logistics", type: 'delivery',
  measure: "Cargo", unit: "tha", verb: "Move it",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Reid", "Pier", "Warehouse"],
  records: [
    { id: 'a', name: "Board 15", amount: 12, stage: "Reid", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Pier 7", amount: 0, stage: "Pier", owner: 'B' },
  ],
}
export const example = <PortRule profile={profile} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<{ limit: number; maximum: boolean; }>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<{ limit: number; maximum: boolean; }>` |
| `defaultValue` | Optional | `ControlState<{ limit: number; maximum: boolean; }>` |
| `onChange` | Optional | `((next: ControlState<{ limit: number; maximum: boolean; }>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
