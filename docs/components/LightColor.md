# LightColor

The color of the lights. Use Swatches with the parameters below. Supply application data and handle the typed callback shown by LightColorProps.

```tsx
import { LightColor } from 'netaspid-ui-kit'


export const example = <LightColor label="Project" options={["#1155ff","#440099"]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `options` | Required | `readonly string[]` |
| `disabled` | Optional | `boolean` |
| `value` | Optional | `string` |
| `defaultValue` | Optional | `string` |
| `onChange` | Optional | `((next: string) => void)` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
