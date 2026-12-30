# ReviewPhotos

Photos of buyers. `onChange` reports the local control state.

```tsx
import { ReviewPhotos } from 'netaspid-ui-kit'

export const example = (
  <ReviewPhotos
    label={"Reviews"}
    options={["image","lamp","room"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
