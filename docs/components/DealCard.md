# DealCard

Use the ArticleCard component. Pass article, onOpen as shown below. The package exports DealCardProps for the full input and callback types.

```tsx
import { DealCard } from 'netaspid-ui-kit'


export const example = <DealCard article={{id:"a",title:"North",description:"Materials"}} onOpen={console.log} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `article` | Required | `Article` |
| `onOpen` | Optional | `((id: string) => void)` |
| `children` | Optional | `ReactNode` |

Removed from this component in 1.0 — `onAction`, `onNavigate`.

[Migration guide](../migration.md)
