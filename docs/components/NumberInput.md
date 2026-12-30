# NumberInput

A number field with step controls. `onChange` receives a number within the configured range. The default step is 1.

```tsx
import { NumberInput } from 'netaspid-ui-kit'

export const example = <NumberInput label="GiB" min={1} max={1024} defaultValue={64}
  onChange={value => console.log(value)} />
```
