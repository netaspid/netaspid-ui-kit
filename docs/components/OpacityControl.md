# OpacityControl

Layer transparency. Use Sample with the parameters below. Supply application data and handle the typed callback shown by OpacityControlProps.

```tsx
import { OpacityControl } from 'netaspid-ui-kit'


export const example = <OpacityControl label="Project" property="opacity" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `number` |
| `defaultValue` | Optional | `number` |
| `onChange` | Optional | `((next: number) => void)` |
| `label` | Required | `string` |
| `children` | Optional | `ReactNode` |
| `property` | Optional | `"opacity" \| "radius" \| "stroke" \| "size" \| "gap"` |

Removed from this component in 1.0 — `initialState`, `onAction`, `options`.

[Migration guide](../migration.md)
