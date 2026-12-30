# PathInput

Path and root catalogue. `vals` holds the current input values.

```tsx
import { PathInput } from 'netaspid-ui-kit'

export const example = (
  <PathInput
    label={"Pathway"}
    options={["Home","Projects","Downloads"]}
    onChange={state => console.log(state)}
  />
)
```
