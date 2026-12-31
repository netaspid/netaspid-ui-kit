# LinkPreview

Icon reference. Use Toggle with the parameters below. Supply application data and handle the typed callback shown by LinkPreviewProps.

```tsx
import { LinkPreview } from 'netaspid-ui-kit'


export const example = <LinkPreview label="Project" />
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

Removed from this component in 1.0 — `initialState`, `onAction`, `options`.

[Migration guide](../migration.md)
