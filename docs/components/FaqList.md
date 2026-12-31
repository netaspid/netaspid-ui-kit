# FaqList

Pass articles as shown below. The package exports FaqListProps for the full input and callback types.

```tsx
import { FaqList } from 'netaspid-ui-kit'


export const example = <FaqList articles={[{id:"a",title:"North",description:"Materials"}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `articles` | Required | `readonly Article[]` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
