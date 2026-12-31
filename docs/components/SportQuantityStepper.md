# SportQuantityStepper

Places / Sports clubs. Replace i with the record ID in activeId and use the typed detail field for the edited value. The QuantityStepper component reads domain labels and records from profile.

```tsx
import { SportQuantityStepper, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Sport', name: "Sports clubs", type: 'slots',
  measure: "Training", unit: "min", verb: "Sign up",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Available", "Selection", "Booking"],
  records: [
    { id: 'a', name: "Court 1", amount: 12, stage: "Available", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Court 2", amount: 0, stage: "Selection", owner: 'B' },
  ],
}
export const example = <SportQuantityStepper profile={profile} onNavigate={target => console.log(target)} onChange={change => console.log(change.activeId, change.detail)} />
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
