# PitchRule

Selection rule / Advertising agency. Replace i with the record ID in activeId and use the typed detail field for the edited value. The Rule component reads domain labels and records from profile.

```tsx
import { PitchRule, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Pitch', name: "Advertising agency", type: 'review',
  measure: "Coverage", unit: "k.", verb: "Accept",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Idea", "Customer", "Done"],
  records: [
    { id: 'a', name: "Campaign", amount: 12, stage: "Idea", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Creative", amount: 0, stage: "Customer", owner: 'B' },
  ],
}
export const example = <PitchRule profile={profile} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<{ limit: number; maximum: boolean; }>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<{ limit: number; maximum: boolean; }>` |
| `defaultValue` | Optional | `ControlState<{ limit: number; maximum: boolean; }>` |
| `onChange` | Optional | `((next: ControlState<{ limit: number; maximum: boolean; }>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
