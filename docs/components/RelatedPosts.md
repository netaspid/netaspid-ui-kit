# RelatedPosts

Similar material. `onChange` reports the local control state.

```tsx
import { RelatedPosts } from 'netaspid-ui-kit'

export const example = (
  <RelatedPosts
    label={"More articles"}
    options={["map","building","lamp"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
