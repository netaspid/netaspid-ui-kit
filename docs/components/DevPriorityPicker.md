# DevPriorityPicker

Priority / Development of software. Replace i with the record ID in activeId and use the typed detail field for the edited value. The PriorityPicker component reads domain labels and records from profile.

```tsx
import { DevPriorityPicker, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Dev', name: "Development of software", type: 'flow',
  measure: "Assessment", unit: "h", verb: "Move over",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Plan", "Development", "Revue"],
  records: [
    { id: 'a', name: "Interface", amount: 12, stage: "Plan", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Service", amount: 0, stage: "Development", owner: 'B' },
  ],
}
export const example = <DevPriorityPicker profile={profile} options={["Normal", "Urgent"]} onNavigate={target => console.log(target)} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `options` | Optional | `readonly string[]` |
| `onNavigate` | Optional | `((destination: string) => void)` |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<string>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<string>` |
| `defaultValue` | Optional | `ControlState<string>` |
| `onChange` | Optional | `((next: ControlState<string>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
