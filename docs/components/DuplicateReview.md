# DuplicateReview

Use the Comparison component. Pass label, before, after as shown below. The package exports DuplicateReviewProps for the full input and callback types.

```tsx
import { DuplicateReview } from 'netaspid-ui-kit'


export const example = <DuplicateReview label="Project" before="Draft" after="Final" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `boolean` |
| `defaultValue` | Optional | `boolean` |
| `onChange` | Optional | `((next: boolean) => void)` |
| `label` | Required | `string` |
| `before` | Required | `string` |
| `after` | Required | `string` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
