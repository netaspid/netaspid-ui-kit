# Annotations

Use Annotations with equal-length numeric series. The selected sample is a zero-based index. Supply axis labels and units through labels and unit.

```tsx
import { Annotations } from 'netaspid-ui-kit'


export const example = <Annotations label="Throughput" series={[{name:"Input",values:[0,12,4]},{name:"Output",values:[8,9,10]}]} onChange={index => console.log(index)} />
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
| `notes` | Optional | `readonly { index: number; text: string; }[]` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
