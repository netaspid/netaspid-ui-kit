# WizardRail

Navigation of the master. Use Steps with the parameters below. Supply application data and handle the typed callback shown by WizardRailProps.

```tsx
import { WizardRail } from 'netaspid-ui-kit'


export const example = <WizardRail label="Project" options={["First", "Second"]} />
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
