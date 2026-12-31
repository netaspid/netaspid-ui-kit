# TopBar

Top panel. Supply application data and handle the typed callback shown by TopBarProps.

```tsx
import { TopBar } from 'netaspid-ui-kit'


export const example = <TopBar label="Project" children="Details" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `children` | Optional | `ReactNode` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
