# PitchTransfer

Ownership transfer / Advertising agency. Replace i with the record ID in activeId and use the typed detail field for the edited value. The Transfer component reads domain labels and records from profile.

```tsx
import { PitchTransfer, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Pitch', name: "Advertising agency", type: 'review',
  measure: "Coverage", unit: "k.", verb: "Accept",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Idea", "Customer", "Done"],
  records: [
    { id: 'a', name: "Campaign", amount: 12, stage: "Idea", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Creative", amount: 0, stage: "Customer", owner: 'B' },
  ],
}
export const example = <PitchTransfer profile={profile} onTransfer={(id, owner) => console.log(id, owner)} onChange={change => console.log(change.activeId, change.detail)} />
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
