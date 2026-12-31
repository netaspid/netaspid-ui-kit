# CallToAction

Use the Toggle component. Pass label as shown below. The package exports CallToActionProps for the full input and callback types.

```tsx
import { CallToAction } from 'netaspid-ui-kit'


export const example = <CallToAction label="Project" />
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

Removed from this component in 1.0 — `onAction`, `onNavigate`.

[Migration guide](../migration.md)
