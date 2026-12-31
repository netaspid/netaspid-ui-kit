# BreadcrumbOverflow

The Curved Path. Use Breadcrumbs with the parameters below. Supply application data and handle the typed callback shown by BreadcrumbOverflowProps.

```tsx
import { BreadcrumbOverflow } from 'netaspid-ui-kit'


export const example = <BreadcrumbOverflow label="Project" items={[{id:"a",label:"First"},{id:"b",label:"Second"}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `items` | Required | `readonly { id: string; label: string; content?: ReactNode; }[]` |
| `value` | Optional | `string` |
| `defaultValue` | Optional | `string` |
| `onChange` | Optional | `((next: string) => void)` |

Removed from this component in 1.0 — `initialState`, `onAction`, `options`.

[Migration guide](../migration.md)
