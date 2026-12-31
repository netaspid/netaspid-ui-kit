# DocumentReview

Pass defaultValue as shown below. The package exports DocumentReviewProps for the full input and callback types.

```tsx
import { DocumentReview } from 'netaspid-ui-kit'


export const example = <DocumentReview defaultValue={[{id:"d",title:"Review",notes:[],approved:false}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `readonly Review[]` |
| `defaultValue` | Optional | `readonly Review[]` |
| `onChange` | Optional | `((next: readonly Review[]) => void)` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
