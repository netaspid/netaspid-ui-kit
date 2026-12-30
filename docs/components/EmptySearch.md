# EmptySearch

Empty search result. `onChange` reports the selected index in `i`.

```tsx
import { EmptySearch } from 'netaspid-ui-kit'

export const example = (
  <EmptySearch
    label={"Empty results"}
    options={["North","West","Centre"]}
    onChange={state => console.log(state)}
  />
)
```
