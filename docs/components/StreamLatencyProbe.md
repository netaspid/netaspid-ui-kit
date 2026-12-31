# StreamLatencyProbe

Measurement / Streaming. Replace i with the record ID in activeId and use the typed detail field for the edited value. The LatencyProbe component reads domain labels and records from profile.

```tsx
import { StreamLatencyProbe, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: 'Stream', name: "Streaming", type: 'watch',
  measure: "Audience", unit: "people.", verb: "Accept",
  owners: ['A', 'B'], slots: ['09:00', '11:00'], stages: ["Ether", "Signal", "Verified"],
  records: [
    { id: 'a', name: "Ether", amount: 12, stage: "Ether", relatedId: 'b', owner: 'A', measurements: [11,12], forecast: [13,14], proposed: 14 },
    { id: 'b', name: "Webinar", amount: 0, stage: "Signal", owner: 'B' },
  ],
}
export const example = <StreamLatencyProbe profile={profile} onNavigate={target => console.log(target)} onChange={change => console.log(change.activeId, change.detail)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `options` | Optional | `readonly string[]` |
| `onNavigate` | Optional | `((destination: string) => void)` |
| `profile` | Required | `DomainProfile` |
| `initialState` | Optional | `Partial<ControlState<number>>` |
| `label` | Optional | `string` |
| `value` | Optional | `ControlState<number>` |
| `defaultValue` | Optional | `ControlState<number>` |
| `onChange` | Optional | `((next: ControlState<number>) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
