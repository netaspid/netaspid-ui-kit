# CourierItemStepper

Number of seats / Courier delivery. Replace i with the record ID in activeId and use the typed detail field for the edited value. The QuantityStepper component reads domain labels and records from profile.

```tsx
import { CourierItemStepper, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Courier', name: "Courier delivery", type: 'delivery',
  measure: "Shoulder", unit: "km", verb: "Pass it on",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Item", "On the way", "Delivered"],
  records: [
    { id: 'a', name: "Order 508", amount: 12, stage: "Item", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Order 321", amount: 0, stage: "On the way", owner: 'B' },
  ],
}
export const example = <CourierItemStepper profile={profile} onNavigate={target => console.log(target)} onChange={change => console.log(change.activeId, change.detail)} />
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
