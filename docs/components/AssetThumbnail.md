# AssetThumbnail

Miniature material. `onChange` reports the local control state.

```tsx
import { AssetThumbnail } from 'netaspid-ui-kit'

export const example = (
  <AssetThumbnail
    label={"Export"}
    options={["1∶1","3∶2","16∶9"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
