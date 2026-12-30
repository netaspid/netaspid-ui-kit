# CheckoutFlow

**Ordering** renders inside a shadow root in the browser and returns an empty container during server rendering. Actions update local state. The application handles external operations.

## Usage

```tsx
import { CheckoutFlow } from 'netaspid-ui-kit'

export const example = (
  <CheckoutFlow
    promotion={{ code: 'WELCOME', percent: 10 }}
    initialState={{ qty: 2 }}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

## Props

Props and event handlers are optional unless marked as required.

`promotion?: { code: string, percent: number }` sets a code of up to 24 characters and a discount from 0 to 100 percent. Matching ignores case and leading or trailing whitespace.

`initialState?: Record<string, unknown>` overrides the built-in initial state. Changing an input reference recreates the instance. Use stable references to preserve selection.

## Output and events

`onChange?(state: Record<string, unknown>)` receives a snapshot after a click, input, selection or form submission. Successive events can report the same values.

The initial scenario state includes `qty: number`, `sku: number`, `delivery: number`, `promo: boolean`, `step: number`, `bad: boolean`.

Quantity (`qty`) ranges from 1 to 8. `sku` and `delivery` are the selected variant and delivery indices. `promo` marks an applied discount and `bad` marks an invalid code. The step index ranges from 0 to 4. The application handles the `order` command and processes payment.

`onAction?(command: string)` receives the command identifier on activation. Examples include `sku:0`, `decr`, `incr`, `order`.
