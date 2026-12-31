# NumberInput

A number field with step controls. `onChange` receives a number within the configured range. The default step is 1.

```tsx
import { NumberInput } from 'netaspid-ui-kit'

export const example = <NumberInput label="GiB" min={1} max={1024} defaultValue={64}
  onChange={value => console.log(value)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `name` | Optional | `string` |
| `ref` | Optional | `Ref<HTMLInputElement>` |
| `min` | Optional | `number` |
| `max` | Optional | `number` |
| `step` | Optional | `number` |
| `value` | Optional | `number` |
| `defaultValue` | Optional | `number` |
| `disabled` | Optional | `boolean` |
| `onChange` | Optional | `((value: number) => void)` |
| `label` | Required | `string` |
| `hint` | Optional | `ReactNode` |
| `error` | Optional | `ReactNode` |
| `id` | Optional | `string` |

[Migration guide](../migration.md)
