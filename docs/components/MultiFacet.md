# MultiFacet

Use the CheckGroup component. Pass label, options as shown below. The package exports MultiFacetProps for the full input and callback types.

```tsx
import { MultiFacet } from 'netaspid-ui-kit'


export const example = <MultiFacet label="Project" options={["First","Second"]} />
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
