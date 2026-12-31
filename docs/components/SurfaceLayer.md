# SurfaceLayer

Surface layer. Use Aspect with the parameters below. Supply application data and handle the typed callback shown by SurfaceLayerProps.

```tsx
import { SurfaceLayer } from 'netaspid-ui-kit'


export const example = <SurfaceLayer label="Project" children="Preview" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `boolean` |
| `defaultValue` | Optional | `boolean` |
| `onChange` | Optional | `((next: boolean) => void)` |
| `label` | Required | `string` |
| `children` | Optional | `ReactNode` |
| `ratio` | Optional | `string` |

Removed from this component in 1.0 — `initialState`, `onAction`, `options`.

[Migration guide](../migration.md)
