# SampleText

Saturation of the text. Use Sample with the parameters below. Supply application data and handle the typed callback shown by SampleTextProps.

```tsx
import { SampleText } from 'netaspid-ui-kit'


export const example = <SampleText label="Project" property="size" />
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
