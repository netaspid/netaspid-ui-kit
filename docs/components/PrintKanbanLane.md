# PrintKanbanLane

Queue / Printing. Replace i with the record ID in activeId and use the typed detail field for the edited value. The OrderQueue component reads domain labels and records from profile.

```tsx
import { PrintKanbanLane, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Print', name: "Printing", type: 'flow',
  measure: "Circulation", unit: "pcs.", verb: "Translate",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Preparation", "Seal", "Pickup"],
  records: [
    { id: 'a', name: "Posters", amount: 12, stage: "Preparation", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Booklets", amount: 0, stage: "Seal", owner: 'B' },
  ],
}
export const example = <PrintKanbanLane profile={profile} options={["Posters", "Booklets", "Postcards"]} onNavigate={target => console.log(target)} onChange={change => console.log(change.activeId, change.detail)} />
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
