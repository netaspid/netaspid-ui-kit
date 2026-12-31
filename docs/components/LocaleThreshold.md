# LocaleThreshold

Threshold check / Translations. Replace i with the record ID in activeId and use the typed detail field for the edited value. The Threshold component reads domain labels and records from profile.

```tsx
import { LocaleThreshold, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Locale', name: "Translations", type: 'review',
  measure: "Lines", unit: "pcs.", verb: "Approval",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Text", "A proofreading", "Done"],
  records: [
    { id: 'a', name: "Annex", amount: 12, stage: "Text", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Website", amount: 0, stage: "A proofreading", owner: 'B' },
  ],
}
export const example = <LocaleThreshold profile={profile} onChange={change => console.log(change.activeId, change.detail)} />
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
