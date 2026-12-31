# TreeNavigation

Section tree. Supply application data and handle the typed callback shown by TreeNavigationProps.

```tsx
import { TreeNavigation } from 'netaspid-ui-kit'


export const example = <TreeNavigation label="Project" items={[{id:"a",label:"First"},{id:"b",label:"Second"}]} />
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
