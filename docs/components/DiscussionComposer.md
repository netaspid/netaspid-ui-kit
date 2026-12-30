# DiscussionComposer

Discussion of the article. `vals` holds the current input values.

```tsx
import { DiscussionComposer } from 'netaspid-ui-kit'

export const example = (
  <DiscussionComposer
    label={"Answer"}
    options={["Mira","Vera","Ilya"]}
    onChange={state => console.log(state)}
  />
)
```
