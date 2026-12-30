# Input

A labeled text input with optional hint, error, leading icon and action. An error takes precedence over the hint. A missing ID is generated automatically. Standard input attributes are supported except size and children. Read the entered text from `event.target.value`.

[Props and types](../../src/Input.tsx)

## Usage

```tsx
import { Input } from 'netaspid-ui-kit'

export const example = <Input label="Pool" hint="Give me a name" onChange={event => console.log(event.target.value)} />
```
