# OnboardKanbanLane

Queue / Staff adaptation. Replace i with the record ID in activeId and use the typed detail field for the edited value. The OrderQueue component reads domain labels and records from profile.

```tsx
import { OnboardKanbanLane, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Onboard', name: "Staff adaptation", type: 'flow',
  measure: "Participants", unit: "people.", verb: "Continue",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Access", "Introduction", "Done"],
  records: [
    { id: 'a', name: "IT Division", amount: 12, stage: "Access", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Sales", amount: 0, stage: "Introduction", owner: 'B' },
  ],
}
export const example = <OnboardKanbanLane profile={profile} options={["IT Division", "Sales", "Operations"]} onNavigate={target => console.log(target)} onChange={change => console.log(change.activeId, change.detail)} />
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
