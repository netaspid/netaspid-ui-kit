# PanelEditor

Pass label as shown below. The package exports PanelEditorProps for the full input and callback types.

```tsx
import { PanelEditor } from 'netaspid-ui-kit'


export const example = <PanelEditor label="Project" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `Appearance` |
| `defaultValue` | Optional | `Appearance` |
| `onChange` | Optional | `((next: Appearance) => void)` |
| `label` | Required | `string` |

Removed from this component in 1.0 — `initialState`, `onAction`, `series`.

[Migration guide](../migration.md)
