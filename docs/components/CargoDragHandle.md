# CargoDragHandle

Stops / Transportation. Replace i with the record ID in activeId and use the typed detail field for the edited value. The OrderQueue component reads domain labels and records from profile.

```tsx
import { CargoDragHandle, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Cargo', name: "Transportation", type: 'delivery',
  measure: "Weight", unit: "kilogram", verb: "Send",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Loading", "Transit", "Unloading"],
  records: [
    { id: 'a', name: "Container A", amount: 12, stage: "Loading", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Tara 55", amount: 0, stage: "Transit", owner: 'B' },
  ],
}
export const example = <CargoDragHandle profile={profile} options={["Container A", "Tara 55", "Palletta 8"]} onNavigate={target => console.log(target)} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `options` | Optional | `readonly string[]` |
| `onNavigate` | Optional | `((destination: string) => void)` |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<readonly string[]>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<readonly string[]>` |
| `defaultValue` | Optional | `ControlState<readonly string[]>` |
| `onChange` | Optional | `((next: ControlState<readonly string[]>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
