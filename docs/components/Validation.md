# Validation

Provide `validate(value)` to return an error message or `undefined` for valid input. Validation runs during rendering.

```tsx
import { Validation } from 'netaspid-ui-kit'

export const example = <Validation label="Name" validate={value => value.trim() ? undefined : 'Enter the name'}
  onChange={event => console.log(event.target.value)} />
```
