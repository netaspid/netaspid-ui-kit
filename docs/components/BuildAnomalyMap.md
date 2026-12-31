# BuildAnomalyMap

Map of events / Assembling systems. Replace i with the record ID in activeId and use the typed detail field for the edited value. The AnomalyMap component reads domain labels and records from profile.

```tsx
import { BuildAnomalyMap, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Build', name: "Assembling systems", type: 'watch',
  measure: "Time", unit: "s", verb: "Mark",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Staffed", "Signal", "Verified"],
  records: [
    { id: 'a', name: "Tests", amount: 12, stage: "Staffed", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Linter", amount: 0, stage: "Signal", owner: 'B' },
  ],
}
export const example = <BuildAnomalyMap profile={profile} options={["Temperature", "Current"]} onNavigate={target => console.log(target)} onChange={change => console.log(change.activeId, change.detail)} />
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
