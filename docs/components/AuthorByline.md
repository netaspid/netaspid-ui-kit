# AuthorByline

Signature of the author. `onChange` reports the selected index in `i`.

```tsx
import { AuthorByline } from 'netaspid-ui-kit'

export const example = (
  <AuthorByline
    label={"Editorial"}
    options={["Mira Lee","Ilya Mironov"]}
    onChange={state => console.log(state)}
  />
)
```
