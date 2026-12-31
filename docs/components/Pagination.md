# Pagination

Pagination. Supply application data and handle the typed callback shown by PaginationProps.

```tsx
import { Pagination } from 'netaspid-ui-kit'


export const example = <Pagination label="Project" pages={4} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `number` |
| `defaultValue` | Optional | `number` |
| `onChange` | Optional | `((next: number) => void)` |
| `label` | Required | `string` |
| `pages` | Required | `number` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
