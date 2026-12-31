# ChoiceCards

Choice cards. Use Tiles with the parameters below. Supply application data and handle the typed callback shown by ChoiceCardsProps.

```tsx
import { ChoiceCards } from 'netaspid-ui-kit'


export const example = <ChoiceCards label="Project" options={["First", "Second"]} />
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
