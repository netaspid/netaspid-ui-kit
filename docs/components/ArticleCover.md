# ArticleCover

Article cover. `onChange` reports the local control state.

```tsx
import { ArticleCover } from 'netaspid-ui-kit'

export const example = (
  <ArticleCover
    label={"Light in architecture"}
    options={["light"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
