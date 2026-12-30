# DotPagination

Carousel points. `onChange` reports the local control state.

```tsx
import { DotPagination } from 'netaspid-ui-kit'

export const example = (
  <DotPagination
    label={"Slide"}
    options={["1","2","3","4"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
