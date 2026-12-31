# SkeletonCard

Skeleton cards. Use Skeleton with the parameters below. Supply application data and handle the typed callback shown by SkeletonCardProps.

```tsx
import { SkeletonCard } from 'netaspid-ui-kit'


export const example = <SkeletonCard label="Project" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `lines` | Optional | `number` |
| `avatar` | Optional | `boolean` |
| `label` | Optional | `string` |

Removed from this component in 1.0 — `initialState`, `onChange`, `onAction`.

[Migration guide](../migration.md)
