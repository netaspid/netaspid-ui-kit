# PageContents

Use the Sidebar component. Pass label, items as shown below. The package exports PageContentsProps for the full input and callback types.

```tsx
import { PageContents } from 'netaspid-ui-kit'


export const example = <PageContents label="Project" items={[{id:"a",label:"First"},{id:"b",label:"Second"}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `items` | Required | `readonly { id: string; label: string; content?: ReactNode; }[]` |
| `value` | Optional | `string` |
| `defaultValue` | Optional | `string` |
| `onChange` | Optional | `((next: string) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
