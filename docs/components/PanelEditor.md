# PanelEditor

Panel settings. Pass equal-length read and write series with at least two finite values each.

```tsx
import { PanelEditor } from 'netaspid-ui-kit'

export const example = (
  <PanelEditor
    series={{ read: [10, 20, 15], write: [5, 8, 6] }}
    onChange={state => console.log(state)}
  />
)
```
