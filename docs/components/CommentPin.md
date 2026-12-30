# CommentPin

A note on canvas. `vals` holds the current input values.

```tsx
import { CommentPin } from 'netaspid-ui-kit'

export const example = (
  <CommentPin
    label={"Discussion"}
    options={["Ilya","Irina","Lev"]}
    onChange={state => console.log(state)}
  />
)
```
