# ResizablePane

Pass label, left, right as shown below. The package exports ResizablePaneProps for the full input and callback types.

```tsx
import { ResizablePane } from 'netaspid-ui-kit'


export const example = <ResizablePane label="Project" left="East" right="West" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `number` |
| `defaultValue` | Optional | `number` |
| `onChange` | Optional | `((next: number) => void)` |
| `label` | Required | `string` |
| `left` | Required | `ReactNode` |
| `right` | Required | `ReactNode` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
