# GrantScene

Review of the application. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Review component reads domain labels and records from profile.

```tsx
import { GrantScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Grant', name: "Grants", type: 'review',
  measure: "Assessment", unit: "score.", verb: "Confirm",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Questionnaire", "Expert", "Outcome"],
  records: [
    { id: 'a', name: "City", amount: 12, stage: "Questionnaire", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Culture", amount: 0, stage: "Expert", owner: 'B' },
  ],
}
export const example = <GrantScene profile={profile} checks={["Name", "Amount"]} />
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
