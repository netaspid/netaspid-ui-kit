# ColorPicker

A color input with a hexadecimal readout. The default is `#145BFA`. Read `event.target.value` on change.

```tsx
import { ColorPicker } from 'netaspid-ui-kit'

export const example = <ColorPicker label="Accent" defaultValue="#145BFA" onChange={event => console.log(event.target.value)} />
```
