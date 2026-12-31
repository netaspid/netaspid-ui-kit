# IncidentReview

Use the AlertConsole component. Pass defaultValue as shown below. The package exports IncidentReviewProps for the full input and callback types.

```tsx
import { IncidentReview } from 'netaspid-ui-kit'


export const example = <IncidentReview defaultValue={[{id:"i",name:"Network",closed:false,acknowledged:false}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `readonly Incident[]` |
| `defaultValue` | Optional | `readonly Incident[]` |
| `onChange` | Optional | `((next: readonly Incident[]) => void)` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
