# PortItemStepper

Number of seats / Maritime logistics. Replace i with the record ID in activeId and use the typed detail field for the edited value. The QuantityStepper component reads domain labels and records from profile.

```tsx
import { PortItemStepper, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Port', name: "Maritime logistics", type: 'delivery',
  measure: "Cargo", unit: "tha", verb: "Move it",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Reid", "Pier", "Warehouse"],
  records: [
    { id: 'a', name: "Board 15", amount: 12, stage: "Reid", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Pier 7", amount: 0, stage: "Pier", owner: 'B' },
  ],
}
export const example = <PortItemStepper profile={profile} onNavigate={target => console.log(target)} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `options` | Optional | `readonly string[]` |
| `onNavigate` | Optional | `((destination: string) => void)` |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<number>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<number>` |
| `defaultValue` | Optional | `ControlState<number>` |
| `onChange` | Optional | `((next: ControlState<number>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
