# Input

A labeled input with optional hint, error, icon and action. The error takes precedence over the hint.

```tsx
import { Input } from 'netaspid-ui-kit'

export const example = <Input label="Pool" hint="Give me a name" onChange={event => console.log(event.target.value)} />
```
