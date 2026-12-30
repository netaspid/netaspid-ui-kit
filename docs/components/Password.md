# Password

A labeled Input with a visibility toggle. The password starts hidden. Toggling visibility preserves the text. Read `event.target.value` in the input change handler. The component supplies its own input type and action.

[Props and types](../../src/Password.tsx)

## Usage

```tsx
import { Password } from 'netaspid-ui-kit'

export const example = <Password label="Password" name="password" autoComplete="current-password" />
```
