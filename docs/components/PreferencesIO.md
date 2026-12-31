# PreferencesIO

Pass value, onChange, onExport as shown below. The package exports PreferencesIOProps for the full input and callback types.

```tsx
import { PreferencesIO } from 'netaspid-ui-kit'


export const example = <PreferencesIO value={{title:"Project",color:"#2355cc"}} onChange={console.log} onExport={file => console.log(file.content)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Required | `Appearance` |
| `onChange` | Required | `(settings: Appearance) => void` |
| `onExport` | Required | `(file: ExportFile) => void` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
