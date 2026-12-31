# AutomationRule

Use the FilterCondition component. Pass label, options, operators as shown below. The package exports AutomationRuleProps for the full input and callback types.

```tsx
import { AutomationRule } from 'netaspid-ui-kit'


export const example = <AutomationRule label="Project" options={["First","Second"]} operators={["=","<"]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `Condition` |
| `defaultValue` | Optional | `Condition` |
| `onChange` | Optional | `((next: Condition) => void)` |
| `label` | Required | `string` |
| `options` | Required | `readonly string[]` |
| `operators` | Required | `readonly string[]` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
