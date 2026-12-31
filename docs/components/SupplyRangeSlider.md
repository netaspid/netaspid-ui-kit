# SupplyRangeSlider

Boundaries / Procurement. Replace i with the record ID in activeId and use the typed detail field for the edited value. The RangeSlider component reads domain labels and records from profile.

```tsx
import { SupplyRangeSlider, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Supply', name: "Procurement", type: 'quota',
  measure: "Volume", unit: "pop.", verb: "Order",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Calculation", "Request", "Ordered"],
  records: [
    { id: 'a', name: "Paper", amount: 12, stage: "Calculation", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Cardboard", amount: 0, stage: "Request", owner: 'B' },
  ],
}
export const example = <SupplyRangeSlider profile={profile} onNavigate={target => console.log(target)} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `options` | Optional | `readonly string[]` |
| `onNavigate` | Optional | `((destination: string) => void)` |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<Bounds>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<Bounds>` |
| `defaultValue` | Optional | `ControlState<Bounds>` |
| `onChange` | Optional | `((next: ControlState<Bounds>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
