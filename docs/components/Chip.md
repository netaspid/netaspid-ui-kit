# Chip

A toggle button using the secondary Button style. Use `selected` or `defaultSelected` (false by default). Activation updates `aria-pressed` and calls `onSelectedChange(selected)`. Calling `preventDefault()` in `onClick` cancels the toggle.

[Props and types](../../src/Chip.tsx)

## Usage

```tsx
import { Chip } from 'netaspid-ui-kit'

export const example = <Chip onSelectedChange={enabled => console.log(enabled)}>Chosen</Chip>
```
