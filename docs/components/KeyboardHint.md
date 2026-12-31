# KeyboardHint

Tip of combination. Use Keys with the parameters below. Supply application data and handle the typed callback shown by KeyboardHintProps.

```tsx
import { KeyboardHint } from 'netaspid-ui-kit'


export const example = <KeyboardHint label="Project" keys={["Ctrl","K"]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `keys` | Required | `readonly string[]` |

Removed from this component in 1.0 — `initialState`, `onChange`, `onAction`, `options`.

[Migration guide](../migration.md)
