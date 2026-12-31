# Status

Label with a neutral, success, warning or danger tone. The default tone is neutral.

```tsx
import { Status } from 'netaspid-ui-kit'

export const example = <Status tone="success">Connected</Status>
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `children` | Required | `ReactNode` |
| `tone` | Optional | `"danger" \| "success" \| "warning" \| "neutral"` |

[Migration guide](../migration.md)
