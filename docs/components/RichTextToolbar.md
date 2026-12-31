# RichTextToolbar

Formatting text. Use ToggleList with the parameters below. Supply application data and handle the typed callback shown by RichTextToolbarProps.

```tsx
import { RichTextToolbar } from 'netaspid-ui-kit'


export const example = <RichTextToolbar label="Project" options={["First", "Second"]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `options` | Required | `readonly string[]` |
| `disabled` | Optional | `boolean` |
| `value` | Optional | `readonly string[]` |
| `defaultValue` | Optional | `readonly string[]` |
| `onChange` | Optional | `((next: readonly string[]) => void)` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
