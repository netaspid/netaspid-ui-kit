# OnboardScene

Exit of staff member. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Transition component reads domain labels and records from profile.

```tsx
import { OnboardScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Onboard', name: "Staff adaptation", type: 'flow',
  measure: "Participants", unit: "people.", verb: "Continue",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Access", "Introduction", "Done"],
  records: [
    { id: 'a', name: "IT Division", amount: 12, stage: "Access", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Sales", amount: 0, stage: "Introduction", owner: 'B' },
  ],
}
export const example = <OnboardScene profile={profile} />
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

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
