# BuildTransfer

Ownership transfer / Assembling systems. Replace i with the record ID in activeId and use the typed detail field for the edited value. The Transfer component reads domain labels and records from profile.

```tsx
import { BuildTransfer, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Build', name: "Assembling systems", type: 'watch',
  measure: "Time", unit: "s", verb: "Mark",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Staffed", "Signal", "Verified"],
  records: [
    { id: 'a', name: "Tests", amount: 12, stage: "Staffed", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Linter", amount: 0, stage: "Signal", owner: 'B' },
  ],
}
export const example = <BuildTransfer profile={profile} onTransfer={(id, owner) => console.log(id, owner)} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<string>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<string>` |
| `defaultValue` | Optional | `ControlState<string>` |
| `onChange` | Optional | `((next: ControlState<string>) => void)` |
| `onTransfer` | Optional | `((id: string, owner: string) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
