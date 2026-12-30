# NumberInput

A labeled numeric field with increment and decrement buttons. Min defaults to 0, max to Infinity and step to 1. The initial value defaults to min. Accepts a controlled value, default value, hint, error, ID and disabled state. `onChange(value)` reports a number within the limits. Leaving the field normalizes the draft value.

[Props and types](../../src/NumberInput.tsx)

## Usage

```tsx
import { NumberInput } from 'netaspid-ui-kit'

export const example = <NumberInput label="GiB" min={1} max={1024} defaultValue={64}
  onChange={value => console.log(value)} />
```
