# TeamPicker

Choosing teams. `onChange` reports the selected indices in `set`.

```tsx
import { TeamPicker } from 'netaspid-ui-kit'

export const example = (
  <TeamPicker
    label={"Participants"}
    options={["Design","Marketing","Engineers"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
