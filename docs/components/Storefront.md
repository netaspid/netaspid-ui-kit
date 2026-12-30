# Storefront

Showcase and basket. `onChange` reports `type`, `cart`. `onExport` receives the file name, content and MIME type.

```tsx
import { Storefront } from 'netaspid-ui-kit'

export const example = (
  <Storefront
    onAction={command => console.log(command)}
    onExport={file => console.log(file.name, file.type, file.content)}
    onChange={state => console.log(state)}
  />
)
```
