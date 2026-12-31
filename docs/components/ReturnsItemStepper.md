# ReturnsItemStepper

Number of seats / Reverse logistics. Replace i with the record ID in activeId and use the typed detail field for the edited value. The QuantityStepper component reads domain labels and records from profile.

```tsx
import { ReturnsItemStepper, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Returns', name: "Reverse logistics", type: 'delivery',
  measure: "Sum", unit: "₽", verb: "Bring in",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Reception", "Examination", "Returns"],
  records: [
    { id: 'a', name: "Request 10", amount: 12, stage: "Reception", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Talon 80", amount: 0, stage: "Examination", owner: 'B' },
  ],
}
export const example = <ReturnsItemStepper profile={profile} onNavigate={target => console.log(target)} onChange={change => console.log(change.activeId, change.detail)} />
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
