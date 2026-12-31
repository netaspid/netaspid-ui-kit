# ReviewThread

Pass label, comments, onPost as shown below. The package exports ReviewThreadProps for the full input and callback types.

```tsx
import { ReviewThread } from 'netaspid-ui-kit'


export const example = <ReviewThread label="Project" comments={["Review"]} onPost={console.log} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `comments` | Required | `readonly string[]` |
| `onPost` | Required | `(text: string) => void` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
