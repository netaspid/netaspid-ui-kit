# RecruitKanbanLane

Queue / Staff selection. Replace i with the record ID in activeId and use the typed detail field for the edited value. The OrderQueue component reads domain labels and records from profile.

```tsx
import { RecruitKanbanLane, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Recruit', name: "Staff selection", type: 'flow',
  measure: "Responses", unit: "people.", verb: "Translate",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Questionnaire", "Meeting", "Offer"],
  records: [
    { id: 'a', name: "Analyst", amount: 12, stage: "Questionnaire", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Engineer", amount: 0, stage: "Meeting", owner: 'B' },
  ],
}
export const example = <RecruitKanbanLane profile={profile} options={["Analyst", "Engineer", "Designer"]} onNavigate={target => console.log(target)} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `options` | Optional | `readonly string[]` |
| `onNavigate` | Optional | `((destination: string) => void)` |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<readonly string[]>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<readonly string[]>` |
| `defaultValue` | Optional | `ControlState<readonly string[]>` |
| `onChange` | Optional | `((next: ControlState<readonly string[]>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
