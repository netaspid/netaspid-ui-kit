# MessageComposer

Editor of the communication. `vals` holds the current input values.

```tsx
import { MessageComposer } from 'netaspid-ui-kit'

export const example = (
  <MessageComposer
    label={"Team"}
    options={["Mira","Peter","Yang"]}
    onChange={state => console.log(state)}
  />
)
```
