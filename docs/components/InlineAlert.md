# InlineAlert

Hint in the line. Use Notice with the parameters below. Supply application data and handle the typed callback shown by InlineAlertProps.

```tsx
import { InlineAlert } from 'netaspid-ui-kit'


export const example = <InlineAlert label="Project" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `disabled` | Optional | `boolean` |
| `icon` | Optional | `ReactNode` |
| `variant` | Optional | `ButtonVariant` |
| `value` | Optional | `boolean` |
| `defaultValue` | Optional | `boolean` |
| `onChange` | Optional | `((next: boolean) => void)` |
| `children` | Optional | `ReactNode` |

Removed from this component in 1.0 — `initialState`, `onAction`, `options`.

[Migration guide](../migration.md)
