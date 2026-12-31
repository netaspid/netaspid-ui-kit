# EstateProjection

Period forecast / Real estate. Replace i with the record ID in activeId and use the typed detail field for the edited value. The Projection component reads domain labels and records from profile.

```tsx
import { EstateProjection, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Estate', name: "Real estate", type: 'flow',
  measure: "Plaza", unit: "m²", verb: "Translate",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Lead", "Showdown", "Booking"],
  records: [
    { id: 'a', name: "Studio 24", amount: 12, stage: "Lead", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Lot 39", amount: 0, stage: "Showdown", owner: 'B' },
  ],
}
export const example = <EstateProjection profile={profile} onChange={change => console.log(change.activeId, change.detail)} />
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
