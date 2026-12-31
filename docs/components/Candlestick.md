# Candlestick

Use Candlestick with equal-length numeric series. The selected sample is a zero-based index. Supply axis labels and units through labels and unit.

```tsx
import { Candlestick } from 'netaspid-ui-kit'


export const example = <Candlestick label="Throughput" series={[{name:"Open",values:[2,1]},{name:"High",values:[3,2]},{name:"Low",values:[0,1]},{name:"Close",values:[1,2]}]} onChange={index => console.log(index)} />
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
