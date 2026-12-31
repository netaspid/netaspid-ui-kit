# CursorPagination

Issuance of cursors. Use Pagination with the parameters below. Supply application data and handle the typed callback shown by CursorPaginationProps.

```tsx
import { CursorPagination } from 'netaspid-ui-kit'


export const example = <CursorPagination label="Project" pages={4} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `number` |
| `defaultValue` | Optional | `number` |
| `onChange` | Optional | `((next: number) => void)` |
| `label` | Required | `string` |
| `pages` | Required | `number` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
