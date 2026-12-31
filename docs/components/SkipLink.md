# SkipLink

Supply the fragment identifier of the destination. Make the destination focusable with tabIndex={-1} if needed. The link becomes visible on focus.

```tsx
import { SkipLink } from 'netaspid-ui-kit'


export const example = <SkipLink label="Skip to content" href="#content" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `href` | Required | ``#${string}`` |

Removed from this component in 1.0 — `initialState`, `onChange`, `onAction`.

[Migration guide](../migration.md)
