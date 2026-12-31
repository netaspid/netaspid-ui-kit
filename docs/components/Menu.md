# Menu

Each item has a value and label. Selecting an enabled item closes the popover and passes the key to `onSelect`.

```tsx
import { Menu } from 'netaspid-ui-kit'

export const example = <Menu items={[{ value: 'copy', label: 'Copy' }]}
  onSelect={key => console.log(key)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `items` | Required | `readonly MenuItem[]` |
| `onSelect` | Required | `(value: string) => void` |
| `trigger` | Optional | `Partial<IconButtonProps>` |

[Migration guide](../migration.md)
