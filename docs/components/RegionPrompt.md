# RegionPrompt

Region of site. `onChange` reports the selected index in `i`.

```tsx
import { RegionPrompt } from 'netaspid-ui-kit'

export const example = (
  <RegionPrompt
    label={"Your city"}
    options={["Lipetsk","Samara","Omsk"]}
    onChange={state => console.log(state)}
  />
)
```
