# PropertyGrid

Pass label, properties as shown below. The package exports PropertyGridProps for the full input and callback types.

```tsx
import { PropertyGrid } from 'netaspid-ui-kit'


export const example = <PropertyGrid label="Project" properties={[{name:"Type",value:"Paper"}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `properties` | Required | `readonly { name: string; value: ReactNode; }[]` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
