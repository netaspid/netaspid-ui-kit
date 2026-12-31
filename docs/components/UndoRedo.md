# UndoRedo

Use the PanelEditor component. Pass label as shown below. The package exports UndoRedoProps for the full input and callback types.

```tsx
import { UndoRedo } from 'netaspid-ui-kit'


export const example = <UndoRedo label="Project" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `Appearance` |
| `defaultValue` | Optional | `Appearance` |
| `onChange` | Optional | `((next: Appearance) => void)` |
| `label` | Required | `string` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
