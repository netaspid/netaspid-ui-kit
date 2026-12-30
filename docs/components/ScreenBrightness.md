# ScreenBrightness

Screen brightness. `vals` holds the current input values.

```tsx
import { ScreenBrightness } from 'netaspid-ui-kit'

export const example = (
  <ScreenBrightness
    label={"Screen"}
    options={["65","%"]}
    onChange={state => console.log(state)}
  />
)
```
