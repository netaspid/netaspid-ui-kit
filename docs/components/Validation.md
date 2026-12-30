# Validation

Supply a label and a validation function that returns an error string or undefined. Validation runs on the initial render and subsequent changes. The default value is an empty string. Read the input change event for the entered text. The component manages the error, action and current value.

[Props and types](../../src/Validation.tsx)

## Usage

```tsx
import { Validation } from 'netaspid-ui-kit'

export const example = <Validation label="Name" validate={value => value.trim() ? undefined : 'Enter the name'}
  onChange={event => console.log(event.target.value)} />
```
