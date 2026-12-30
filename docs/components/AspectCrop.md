# AspectCrop

Frame mask. `onChange` reports the local control state.

```tsx
import { AspectCrop } from 'netaspid-ui-kit'

export const example = (
  <AspectCrop
    label={"Footage"}
    options={["4∶5","1∶1","16∶9"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
