# Button

A native button for actions and form submission.

```tsx
import { Button, type ButtonProps } from 'netaspid-ui-kit'

type SaveButtonProps = {
  saving: boolean
  onSave: NonNullable<ButtonProps['onClick']>
}

export function SaveButton({ saving, onSave }: SaveButtonProps) {
  return (
    <Button loading={saving} onClick={onSave}>
      Save
    </Button>
  )
}
```

## Props

Button accepts standard button attributes and a ref to the HTMLButtonElement. All props are optional.

| Prop | Default | Behavior |
| --- | --- | --- |
| `children` | — | Visible label. Provide an accessible name for an icon-only action. |
| `variant` | `primary` | Also accepts secondary, ghost and danger. |
| `size` | Inherited from density | 2xs, xs, sm, md, lg, xl and 2xl correspond to heights of 20, 24, 32, 40, 48, 56 and 64 pixels. |
| `type` | `button` | Use submit to submit a form or reset to reset it. |
| `icon` | — | Decorative React node, replaced by an indicator while loading. |
| `iconPosition` | `leading` | Places the icon or loading indicator before or after the text. |
| `loading` | false | Preserves focus, sets aria-busy and aria-disabled, and suppresses repeat activation. |
| `disabled` | false | Applies native disabled behavior and takes precedence over loading. |

## Events and appearance

Mouse or keyboard activation calls `onClick(event)` with a React button event. Loading and disabled buttons suppress the callback. The application controls the loading state.

Set `data-style` and `data-theme` on a common ancestor. Styles include enterprise (default), minimal, material, soft and premium. Themes include light (default), graphite, oled and paper. When size is omitted, compact, regular and relaxed densities select sm, md and lg respectively.
