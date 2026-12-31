# Skeleton

Loading placeholder with three lines and an avatar by default. Set `lines`, `avatar` and `label` to match the content.

```tsx
import { Skeleton } from 'netaspid-ui-kit'

export const example = <Skeleton lines={2} avatar={false} label="Downloading the list" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `lines` | Optional | `number` |
| `avatar` | Optional | `boolean` |
| `label` | Optional | `string` |

[Migration guide](../migration.md)
