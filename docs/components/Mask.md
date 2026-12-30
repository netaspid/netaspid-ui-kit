# Mask

A labeled World Wide Name (WWN) input. Accepts up to 16 hexadecimal digits, converts them to uppercase and separates pairs with colons. Use `value` or `defaultValue` for a string value. `onChange(value)` receives the formatted text, including partial input.

[Props and types](../../src/Mask.tsx)

## Usage

```tsx
import { Mask } from 'netaspid-ui-kit'

export const example = <Mask label="WWN" defaultValue="5000c500" onChange={value => console.log(value)} />
```
