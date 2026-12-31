# AuthorPersonPicker

Expert / Publisher. Replace i with the record ID in activeId and use the typed detail field for the edited value. The Team component reads domain labels and records from profile.

```tsx
import { AuthorPersonPicker, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Author', name: "Publisher", type: 'review',
  measure: "Volume", unit: "strap.", verb: "Agree",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Manuscript", "Bridging", "Seal"],
  records: [
    { id: 'a', name: "Head 2", amount: 12, stage: "Manuscript", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Introduction", amount: 0, stage: "Bridging", owner: 'B' },
  ],
}
export const example = <AuthorPersonPicker profile={profile} onNavigate={target => console.log(target)} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `options` | Optional | `readonly string[]` |
| `onNavigate` | Optional | `((destination: string) => void)` |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<string>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<string>` |
| `defaultValue` | Optional | `ControlState<string>` |
| `onChange` | Optional | `((next: ControlState<string>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
