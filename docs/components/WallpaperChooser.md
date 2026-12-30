# WallpaperChooser

Background selection. `onChange` reports the local control state.

```tsx
import { WallpaperChooser } from 'netaspid-ui-kit'

export const example = (
  <WallpaperChooser
    label={"Von"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
