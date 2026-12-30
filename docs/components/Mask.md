# Mask

A WWN field that groups up to 16 hexadecimal digits in pairs. `onChange` receives the formatted text.

```tsx
import { Mask } from 'netaspid-ui-kit'

export const example = <Mask label="WWN" defaultValue="5000c500" onChange={value => console.log(value)} />
```
