# TraceWaterfall

Use the RangeBars component. Pass label, series as shown below. The package exports TraceWaterfallProps for the full input and callback types.

```tsx
import { TraceWaterfall } from 'netaspid-ui-kit'


export const example = <TraceWaterfall label="Project" series={{read:[1,2],write:[3,4]}} />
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
