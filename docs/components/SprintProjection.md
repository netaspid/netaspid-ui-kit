# SprintProjection

Period forecast / Team resources. Replace i with the record ID in activeId and use the typed detail field for the edited value. The Projection component reads domain labels and records from profile.

```tsx
import { SprintProjection, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Sprint', name: "Team resources", type: 'quota',
  measure: "Reserve", unit: "h", verb: "Highlight",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Plan", "Assessment", "Taken"],
  records: [
    { id: 'a', name: "Service", amount: 12, stage: "Plan", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Portal", amount: 0, stage: "Assessment", owner: 'B' },
  ],
}
export const example = <SprintProjection profile={profile} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<number>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<number>` |
| `defaultValue` | Optional | `ControlState<number>` |
| `onChange` | Optional | `((next: ControlState<number>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
