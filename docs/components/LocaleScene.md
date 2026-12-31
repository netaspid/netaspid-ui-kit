# LocaleScene

Acceptance of localization. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Review component reads domain labels and records from profile.

```tsx
import { LocaleScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Locale', name: "Translations", type: 'review',
  measure: "Lines", unit: "pcs.", verb: "Approval",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Text", "A proofreading", "Done"],
  records: [
    { id: 'a', name: "Annex", amount: 12, stage: "Text", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Website", amount: 0, stage: "A proofreading", owner: 'B' },
  ],
}
export const example = <LocaleScene profile={profile} checks={["Name", "Amount"]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `profile` | Required | `DomainProfile` |
| `defaultActiveId` | Optional | `string` |
| `onSelect` | Optional | `((id: string) => void)` |
| `value` | Optional | `WorkflowState` |
| `defaultValue` | Optional | `WorkflowState` |
| `onChange` | Optional | `((next: WorkflowState) => void)` |
| `checks` | Required | `readonly string[]` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
