# ColorPicker

Supply a label and a color in `#RRGGBB` format using `value` or `defaultValue`. The default is `#145BFA`. The native color input displays the uppercase code. Read the selected color from `event.target.value` in the change handler.

[Props and types](../../src/ColorPicker.tsx)

## Usage

```tsx
import { ColorPicker } from 'netaspid-ui-kit'

export const example = <ColorPicker label="Accent" defaultValue="#145BFA" onChange={event => console.log(event.target.value)} />
```
