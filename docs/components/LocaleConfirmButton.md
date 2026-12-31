# LocaleConfirmButton

Confirmation / Translations. Replace i with the record ID in activeId and use the typed detail field for the edited value. The ConfirmButton component reads domain labels and records from profile.

```tsx
import { LocaleConfirmButton, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Locale', name: "Translations", type: 'review',
  measure: "Lines", unit: "pcs.", verb: "Approval",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Text", "A proofreading", "Done"],
  records: [
    { id: 'a', name: "Annex", amount: 12, stage: "Text", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Website", amount: 0, stage: "A proofreading", owner: 'B' },
  ],
}
export const example = <LocaleConfirmButton profile={profile} onNavigate={target => console.log(target)} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `options` | Optional | `readonly string[]` |
| `onNavigate` | Optional | `((destination: string) => void)` |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<boolean>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<boolean>` |
| `defaultValue` | Optional | `ControlState<boolean>` |
| `onChange` | Optional | `((next: ControlState<boolean>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
