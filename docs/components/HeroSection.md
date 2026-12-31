# HeroSection

Use the ArticleCard component. Pass article, onOpen as shown below. The package exports HeroSectionProps for the full input and callback types.

```tsx
import { HeroSection } from 'netaspid-ui-kit'


export const example = <HeroSection article={{id:"a",title:"North",description:"Materials"}} onOpen={console.log} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `article` | Required | `Article` |
| `onOpen` | Optional | `((id: string) => void)` |
| `children` | Optional | `ReactNode` |

Removed from this component in 1.0 — `onAction`, `onNavigate`.

[Migration guide](../migration.md)
