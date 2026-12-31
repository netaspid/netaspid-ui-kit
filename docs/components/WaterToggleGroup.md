# WaterToggleGroup

Channels / Water supply. Replace i with the record ID in activeId and use the typed detail field for the edited value. The ToggleGroup component reads domain labels and records from profile.

```tsx
import { WaterToggleGroup, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Water', name: "Water supply", type: 'watch',
  measure: "Expenditure", unit: "m³/h", verb: "Mark",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Norma", "Signal", "Verified"],
  records: [
    { id: 'a', name: "Entering 1", amount: 12, stage: "Norma", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Section 2", amount: 0, stage: "Signal", owner: 'B' },
  ],
}
export const example = <WaterToggleGroup profile={profile} options={["Email", "SMS"]} onNavigate={target => console.log(target)} onChange={change => console.log(change.activeId, change.detail)} />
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
