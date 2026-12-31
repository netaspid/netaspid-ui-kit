# FileBrowser

Use the TreeNavigation component. Pass label, items as shown below. The package exports FileBrowserProps for the full input and callback types.

```tsx
import { FileBrowser } from 'netaspid-ui-kit'


export const example = <FileBrowser label="Project" items={[{id:"a",label:"First"},{id:"b",label:"Second"}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `string` |
| `defaultValue` | Optional | `string` |
| `onChange` | Optional | `((next: string) => void)` |
| `label` | Required | `string` |
| `items` | Required | `readonly Node[]` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
