# TouchpointLog

Use the ActivityFeed component. Pass label, events as shown below. The package exports TouchpointLogProps for the full input and callback types.

```tsx
import { TouchpointLog } from 'netaspid-ui-kit'


export const example = <TouchpointLog label="Project" events={[{id:"e",at:"2025-03-20T11:00:00Z",text:"Accepted"}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `events` | Required | `readonly { id: string; at: string; text: string; }[]` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
