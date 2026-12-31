# MediaCarousel

Pass articles as shown below. The package exports MediaCarouselProps for the full input and callback types.

```tsx
import { MediaCarousel } from 'netaspid-ui-kit'


export const example = <MediaCarousel articles={[{id:"a",title:"North",description:"Materials"},{id:"b",title:"South",description:"Parts"}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `number` |
| `defaultValue` | Optional | `number` |
| `onChange` | Optional | `((next: number) => void)` |
| `articles` | Required | `readonly Article[]` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
