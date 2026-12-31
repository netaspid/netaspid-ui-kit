# BentoFeature

Use the FeatureGrid component. Pass articles, onOpen as shown below. The package exports BentoFeatureProps for the full input and callback types.

```tsx
import { BentoFeature } from 'netaspid-ui-kit'


export const example = <BentoFeature articles={[{id:"a",title:"North",description:"Materials"}]} onOpen={console.log} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `articles` | Required | `readonly Article[]` |
| `onOpen` | Optional | `((id: string) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
