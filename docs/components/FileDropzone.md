# FileDropzone

Loading area. Use FileDrop with the parameters below. Supply application data and handle the typed callback shown by FileDropzoneProps.

```tsx
import { FileDropzone } from 'netaspid-ui-kit'


export const example = <FileDropzone label="Project" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `readonly File[]` |
| `defaultValue` | Optional | `readonly File[]` |
| `onChange` | Optional | `((next: readonly File[]) => void)` |
| `label` | Required | `string` |
| `disabled` | Optional | `boolean` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
