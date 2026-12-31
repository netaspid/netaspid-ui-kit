# GridLatencyProbe

Measurement / The power grid. Replace i with the record ID in activeId and use the typed detail field for the edited value. The LatencyProbe component reads domain labels and records from profile.

```tsx
import { GridLatencyProbe, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Grid', name: "The power grid", type: 'watch',
  measure: "Load", unit: "kW", verb: "Mark",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Staffed", "Signal", "Verified"],
  records: [
    { id: 'a', name: "Section A", amount: 12, stage: "Staffed", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Line 8", amount: 0, stage: "Signal", owner: 'B' },
  ],
}
export const example = <GridLatencyProbe profile={profile} onNavigate={target => console.log(target)} onChange={change => console.log(change.activeId, change.detail)} />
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
