# SalesFunnel

Use the FunnelChart component. Pass label, series as shown below. The package exports SalesFunnelProps for the full input and callback types.

```tsx
import { SalesFunnel } from 'netaspid-ui-kit'


export const example = <SalesFunnel label="Project" series={[{name:"Deals",values:[8,4,2]}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `series` | Required | `readonly Series[] \| { read: readonly number[]; write: readonly number[]; }` |
| `labels` | Optional | `readonly string[]` |
| `unit` | Optional | `string` |
| `minimum` | Optional | `number` |
| `maximum` | Optional | `number` |
| `value` | Optional | `number` |
| `defaultValue` | Optional | `number` |
| `onChange` | Optional | `((next: number) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
