# DragDrop

Use the Reorder component. Pass label, options as shown below. The package exports DragDropProps for the full input and callback types.

```tsx
import { DragDrop } from 'netaspid-ui-kit'


export const example = <DragDrop label="Project" options={["First","Second"]} />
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

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
