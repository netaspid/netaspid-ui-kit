# ClinicScene

Admission timing. Read records, reservations and log from onChange. Pass value to control the history snapshot. The Schedule component reads domain labels and records from profile.

```tsx
import { ClinicScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Clinic', name: "Enrollment in the clinic", type: 'slots',
  measure: "Duration", unit: "min", verb: "Write down",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Request", "Confirmed", "Appointed"],
  records: [
    { id: 'a', name: "Reception", amount: 12, stage: "Request", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Diagnostics", amount: 0, stage: "Confirmed", owner: 'B' },
  ],
}
export const example = <ClinicScene profile={profile} />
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
