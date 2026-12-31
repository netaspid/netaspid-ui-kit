# MonitoringWall

Use the SharedCursor component. Pass charts as shown below. The package exports MonitoringWallProps for the full input and callback types.

```tsx
import { MonitoringWall } from 'netaspid-ui-kit'


export const example = <MonitoringWall charts={[{label:"Load",series:[{name:"Input",values:[0,12,4]}]}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `number` |
| `defaultValue` | Optional | `number` |
| `onChange` | Optional | `((next: number) => void)` |
| `charts` | Required | `readonly Omit<ChartProps, keyof Editable<number>>[]` |

Removed from this component in 1.0 — `onAction`, `series`.

[Migration guide](../migration.md)
