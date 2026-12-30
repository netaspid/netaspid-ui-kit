# Mentions

Mention. `vals` holds the current input values.

```tsx
import { Mentions } from 'netaspid-ui-kit'

export const example = (
  <Mentions
    label={"Commentary"}
    options={["Anna","Ilya","Mira"]}
    onChange={state => console.log(state)}
  />
)
```
