# Avatar

Supply a name, image URL or initials. The name supplies fallback initials. Providing `onClick` makes the avatar a button.

```tsx
import { Avatar } from 'netaspid-ui-kit'

export const example = <Avatar name="Anna Belova" onClick={() => console.log('Profile')} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `name` | Required | `string` |
| `initials` | Optional | `string` |
| `src` | Optional | `string` |
| `color` | Optional | `string` |
| `onClick` | Optional | `(() => void)` |

[Migration guide](../migration.md)
