# FloatingAction

Use the native onClick handler for activation and type for form behavior. Supply a label. The optional icon is a React node.

```tsx
import { FloatingAction } from 'netaspid-ui-kit'


export const example = <FloatingAction label="Project" onClick={data => console.log(data)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `form` | Optional | `string` |
| `slot` | Optional | `string` |
| `style` | Optional | `CSSProperties` |
| `title` | Optional | `string` |
| `type` | Optional | `"button" \| "submit" \| "reset"` |
| `key` | Optional | `Key \| null` |
| `name` | Optional | `string` |
| `suppressHydrationWarning` | Optional | `boolean` |
| `className` | Optional | `string` |
| `color` | Optional | `string` |
| `id` | Optional | `string` |
| `lang` | Optional | `string` |
| `nonce` | Optional | `string` |
| `part` | Optional | `string` |
| `role` | Optional | `AriaRole` |
| `tabIndex` | Optional | `number` |
| `aria-activedescendant` | Optional | `string` |
| `aria-atomic` | Optional | `Booleanish` |
| `aria-autocomplete` | Optional | `"none" \| "list" \| "inline" \| "both"` |
| `aria-braillelabel` | Optional | `string` |
| `aria-brailleroledescription` | Optional | `string` |
| `aria-busy` | Optional | `Booleanish` |
| `aria-checked` | Optional | `boolean \| "true" \| "false" \| "mixed"` |
| `aria-colcount` | Optional | `number` |
| `aria-colindex` | Optional | `number` |
| `aria-colindextext` | Optional | `string` |
| `aria-colspan` | Optional | `number` |
| `aria-controls` | Optional | `string` |
| `aria-current` | Optional | `boolean \| "time" \| "true" \| "false" \| "page" \| "step" \| "location" \| "date"` |
| `aria-describedby` | Optional | `string` |
| `aria-description` | Optional | `string` |
| `aria-details` | Optional | `string` |
| `aria-disabled` | Optional | `Booleanish` |
| `aria-dropeffect` | Optional | `"link" \| "none" \| "copy" \| "execute" \| "move" \| "popup"` |
| `aria-errormessage` | Optional | `string` |
| `aria-expanded` | Optional | `Booleanish` |
| `aria-flowto` | Optional | `string` |
| `aria-grabbed` | Optional | `Booleanish` |
| `aria-haspopup` | Optional | `boolean \| "dialog" \| "menu" \| "true" \| "false" \| "grid" \| "listbox" \| "tree"` |
| `aria-hidden` | Optional | `Booleanish` |
| `aria-invalid` | Optional | `boolean \| "true" \| "false" \| "grammar" \| "spelling"` |
| `aria-keyshortcuts` | Optional | `string` |
| `aria-label` | Optional | `string` |
| `aria-labelledby` | Optional | `string` |
| `aria-level` | Optional | `number` |
| `aria-live` | Optional | `"off" \| "assertive" \| "polite"` |
| `aria-modal` | Optional | `Booleanish` |
| `aria-multiline` | Optional | `Booleanish` |
| `aria-multiselectable` | Optional | `Booleanish` |
| `aria-orientation` | Optional | `"horizontal" \| "vertical"` |
| `aria-owns` | Optional | `string` |
| `aria-placeholder` | Optional | `string` |
| `aria-posinset` | Optional | `number` |
| `aria-pressed` | Optional | `boolean \| "true" \| "false" \| "mixed"` |
| `aria-readonly` | Optional | `Booleanish` |
| `aria-relevant` | Optional | `"text" \| "additions" \| "additions removals" \| "additions text" \| "all" \| "removals" \| "removals additions" \| "removals text" \| "text additions" \| "text removals"` |
| `aria-required` | Optional | `Booleanish` |
| `aria-roledescription` | Optional | `string` |
| `aria-rowcount` | Optional | `number` |
| `aria-rowindex` | Optional | `number` |
| `aria-rowindextext` | Optional | `string` |
| `aria-rowspan` | Optional | `number` |
| `aria-selected` | Optional | `Booleanish` |
| `aria-setsize` | Optional | `number` |
| `aria-sort` | Optional | `"none" \| "ascending" \| "descending" \| "other"` |
| `aria-valuemax` | Optional | `number` |
| `aria-valuemin` | Optional | `number` |
| `aria-valuenow` | Optional | `number` |
| `aria-valuetext` | Optional | `string` |
| `onCopy` | Optional | `ClipboardEventHandler<HTMLButtonElement>` |
| `onCopyCapture` | Optional | `ClipboardEventHandler<HTMLButtonElement>` |
| `onCut` | Optional | `ClipboardEventHandler<HTMLButtonElement>` |
| `onCutCapture` | Optional | `ClipboardEventHandler<HTMLButtonElement>` |
| `onPaste` | Optional | `ClipboardEventHandler<HTMLButtonElement>` |
| `onPasteCapture` | Optional | `ClipboardEventHandler<HTMLButtonElement>` |
| `onCompositionEnd` | Optional | `CompositionEventHandler<HTMLButtonElement>` |
| `onCompositionEndCapture` | Optional | `CompositionEventHandler<HTMLButtonElement>` |
| `onCompositionStart` | Optional | `CompositionEventHandler<HTMLButtonElement>` |
| `onCompositionStartCapture` | Optional | `CompositionEventHandler<HTMLButtonElement>` |
| `onCompositionUpdate` | Optional | `CompositionEventHandler<HTMLButtonElement>` |
| `onCompositionUpdateCapture` | Optional | `CompositionEventHandler<HTMLButtonElement>` |
| `onFocus` | Optional | `FocusEventHandler<HTMLButtonElement>` |
| `onFocusCapture` | Optional | `FocusEventHandler<HTMLButtonElement>` |
| `onBlur` | Optional | `FocusEventHandler<HTMLButtonElement>` |
| `onBlurCapture` | Optional | `FocusEventHandler<HTMLButtonElement>` |
| `onChange` | Optional | `ChangeEventHandler<HTMLButtonElement, Element>` |
| `onChangeCapture` | Optional | `ChangeEventHandler<HTMLButtonElement, Element>` |
| `onBeforeInput` | Optional | `InputEventHandler<HTMLButtonElement>` |
| `onBeforeInputCapture` | Optional | `InputEventHandler<HTMLButtonElement>` |
| `onInput` | Optional | `InputEventHandler<HTMLButtonElement>` |
| `onInputCapture` | Optional | `InputEventHandler<HTMLButtonElement>` |
| `onReset` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onResetCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onSubmit` | Optional | `SubmitEventHandler<HTMLButtonElement>` |
| `onSubmitCapture` | Optional | `SubmitEventHandler<HTMLButtonElement>` |
| `onInvalid` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onInvalidCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onLoad` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onLoadCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onError` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onErrorCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onKeyDown` | Optional | `KeyboardEventHandler<HTMLButtonElement>` |
| `onKeyDownCapture` | Optional | `KeyboardEventHandler<HTMLButtonElement>` |
| `onKeyPress` | Optional | `KeyboardEventHandler<HTMLButtonElement>` |
| `onKeyPressCapture` | Optional | `KeyboardEventHandler<HTMLButtonElement>` |
| `onKeyUp` | Optional | `KeyboardEventHandler<HTMLButtonElement>` |
| `onKeyUpCapture` | Optional | `KeyboardEventHandler<HTMLButtonElement>` |
| `onAbort` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onAbortCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onCanPlay` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onCanPlayCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onCanPlayThrough` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onCanPlayThroughCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onDurationChange` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onDurationChangeCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onEmptied` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onEmptiedCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onEncrypted` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onEncryptedCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onEnded` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onEndedCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onLoadedData` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onLoadedDataCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onLoadedMetadata` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onLoadedMetadataCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onLoadStart` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onLoadStartCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onPause` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onPauseCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onPlay` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onPlayCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onPlaying` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onPlayingCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onProgress` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onProgressCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onRateChange` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onRateChangeCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onSeeked` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onSeekedCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onSeeking` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onSeekingCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onStalled` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onStalledCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onSuspend` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onSuspendCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onTimeUpdate` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onTimeUpdateCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onVolumeChange` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onVolumeChangeCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onWaiting` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onWaitingCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onAuxClick` | Optional | `MouseEventHandler<HTMLButtonElement>` |
| `onAuxClickCapture` | Optional | `MouseEventHandler<HTMLButtonElement>` |
| `onClick` | Optional | `MouseEventHandler<HTMLButtonElement>` |
| `onClickCapture` | Optional | `MouseEventHandler<HTMLButtonElement>` |
| `onContextMenu` | Optional | `MouseEventHandler<HTMLButtonElement>` |
| `onContextMenuCapture` | Optional | `MouseEventHandler<HTMLButtonElement>` |
| `onDoubleClick` | Optional | `MouseEventHandler<HTMLButtonElement>` |
| `onDoubleClickCapture` | Optional | `MouseEventHandler<HTMLButtonElement>` |
| `onDrag` | Optional | `DragEventHandler<HTMLButtonElement>` |
| `onDragCapture` | Optional | `DragEventHandler<HTMLButtonElement>` |
| `onDragEnd` | Optional | `DragEventHandler<HTMLButtonElement>` |
| `onDragEndCapture` | Optional | `DragEventHandler<HTMLButtonElement>` |
| `onDragEnter` | Optional | `DragEventHandler<HTMLButtonElement>` |
| `onDragEnterCapture` | Optional | `DragEventHandler<HTMLButtonElement>` |
| `onDragExit` | Optional | `DragEventHandler<HTMLButtonElement>` |
| `onDragExitCapture` | Optional | `DragEventHandler<HTMLButtonElement>` |
| `onDragLeave` | Optional | `DragEventHandler<HTMLButtonElement>` |
| `onDragLeaveCapture` | Optional | `DragEventHandler<HTMLButtonElement>` |
| `onDragOver` | Optional | `DragEventHandler<HTMLButtonElement>` |
| `onDragOverCapture` | Optional | `DragEventHandler<HTMLButtonElement>` |
| `onDragStart` | Optional | `DragEventHandler<HTMLButtonElement>` |
| `onDragStartCapture` | Optional | `DragEventHandler<HTMLButtonElement>` |
| `onDrop` | Optional | `DragEventHandler<HTMLButtonElement>` |
| `onDropCapture` | Optional | `DragEventHandler<HTMLButtonElement>` |
| `onMouseDown` | Optional | `MouseEventHandler<HTMLButtonElement>` |
| `onMouseDownCapture` | Optional | `MouseEventHandler<HTMLButtonElement>` |
| `onMouseEnter` | Optional | `MouseEventHandler<HTMLButtonElement>` |
| `onMouseLeave` | Optional | `MouseEventHandler<HTMLButtonElement>` |
| `onMouseMove` | Optional | `MouseEventHandler<HTMLButtonElement>` |
| `onMouseMoveCapture` | Optional | `MouseEventHandler<HTMLButtonElement>` |
| `onMouseOut` | Optional | `MouseEventHandler<HTMLButtonElement>` |
| `onMouseOutCapture` | Optional | `MouseEventHandler<HTMLButtonElement>` |
| `onMouseOver` | Optional | `MouseEventHandler<HTMLButtonElement>` |
| `onMouseOverCapture` | Optional | `MouseEventHandler<HTMLButtonElement>` |
| `onMouseUp` | Optional | `MouseEventHandler<HTMLButtonElement>` |
| `onMouseUpCapture` | Optional | `MouseEventHandler<HTMLButtonElement>` |
| `onSelect` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onSelectCapture` | Optional | `ReactEventHandler<HTMLButtonElement>` |
| `onTouchCancel` | Optional | `TouchEventHandler<HTMLButtonElement>` |
| `onTouchCancelCapture` | Optional | `TouchEventHandler<HTMLButtonElement>` |
| `onTouchEnd` | Optional | `TouchEventHandler<HTMLButtonElement>` |
| `onTouchEndCapture` | Optional | `TouchEventHandler<HTMLButtonElement>` |
| `onTouchMove` | Optional | `TouchEventHandler<HTMLButtonElement>` |
| `onTouchMoveCapture` | Optional | `TouchEventHandler<HTMLButtonElement>` |
| `onTouchStart` | Optional | `TouchEventHandler<HTMLButtonElement>` |
| `onTouchStartCapture` | Optional | `TouchEventHandler<HTMLButtonElement>` |
| `onPointerDown` | Optional | `PointerEventHandler<HTMLButtonElement>` |
| `onPointerDownCapture` | Optional | `PointerEventHandler<HTMLButtonElement>` |
| `onPointerMove` | Optional | `PointerEventHandler<HTMLButtonElement>` |
| `onPointerMoveCapture` | Optional | `PointerEventHandler<HTMLButtonElement>` |
| `onPointerUp` | Optional | `PointerEventHandler<HTMLButtonElement>` |
| `onPointerUpCapture` | Optional | `PointerEventHandler<HTMLButtonElement>` |
| `onPointerCancel` | Optional | `PointerEventHandler<HTMLButtonElement>` |
| `onPointerCancelCapture` | Optional | `PointerEventHandler<HTMLButtonElement>` |
| `onPointerEnter` | Optional | `PointerEventHandler<HTMLButtonElement>` |
| `onPointerLeave` | Optional | `PointerEventHandler<HTMLButtonElement>` |
| `onPointerOver` | Optional | `PointerEventHandler<HTMLButtonElement>` |
| `onPointerOverCapture` | Optional | `PointerEventHandler<HTMLButtonElement>` |
| `onPointerOut` | Optional | `PointerEventHandler<HTMLButtonElement>` |
| `onPointerOutCapture` | Optional | `PointerEventHandler<HTMLButtonElement>` |
| `onGotPointerCapture` | Optional | `PointerEventHandler<HTMLButtonElement>` |
| `onGotPointerCaptureCapture` | Optional | `PointerEventHandler<HTMLButtonElement>` |
| `onLostPointerCapture` | Optional | `PointerEventHandler<HTMLButtonElement>` |
| `onLostPointerCaptureCapture` | Optional | `PointerEventHandler<HTMLButtonElement>` |
| `onScroll` | Optional | `UIEventHandler<HTMLButtonElement>` |
| `onScrollCapture` | Optional | `UIEventHandler<HTMLButtonElement>` |
| `onScrollEnd` | Optional | `UIEventHandler<HTMLButtonElement>` |
| `onScrollEndCapture` | Optional | `UIEventHandler<HTMLButtonElement>` |
| `onWheel` | Optional | `WheelEventHandler<HTMLButtonElement>` |
| `onWheelCapture` | Optional | `WheelEventHandler<HTMLButtonElement>` |
| `onAnimationStart` | Optional | `AnimationEventHandler<HTMLButtonElement>` |
| `onAnimationStartCapture` | Optional | `AnimationEventHandler<HTMLButtonElement>` |
| `onAnimationEnd` | Optional | `AnimationEventHandler<HTMLButtonElement>` |
| `onAnimationEndCapture` | Optional | `AnimationEventHandler<HTMLButtonElement>` |
| `onAnimationIteration` | Optional | `AnimationEventHandler<HTMLButtonElement>` |
| `onAnimationIterationCapture` | Optional | `AnimationEventHandler<HTMLButtonElement>` |
| `onToggle` | Optional | `ToggleEventHandler<HTMLButtonElement>` |
| `onBeforeToggle` | Optional | `ToggleEventHandler<HTMLButtonElement>` |
| `onTransitionCancel` | Optional | `TransitionEventHandler<HTMLButtonElement>` |
| `onTransitionCancelCapture` | Optional | `TransitionEventHandler<HTMLButtonElement>` |
| `onTransitionEnd` | Optional | `TransitionEventHandler<HTMLButtonElement>` |
| `onTransitionEndCapture` | Optional | `TransitionEventHandler<HTMLButtonElement>` |
| `onTransitionRun` | Optional | `TransitionEventHandler<HTMLButtonElement>` |
| `onTransitionRunCapture` | Optional | `TransitionEventHandler<HTMLButtonElement>` |
| `onTransitionStart` | Optional | `TransitionEventHandler<HTMLButtonElement>` |
| `onTransitionStartCapture` | Optional | `TransitionEventHandler<HTMLButtonElement>` |
| `ref` | Optional | `Ref<HTMLButtonElement>` |
| `icon` | Optional | `ReactNode` |
| `iconPosition` | Optional | `"leading" \| "trailing"` |
| `size` | Optional | `ButtonSize` |
| `loading` | Optional | `boolean` |
| `disabled` | Optional | `boolean` |
| `formAction` | Optional | `string \| ((formData: FormData) => void \| Promise<void>)` |
| `formEncType` | Optional | `string` |
| `formMethod` | Optional | `string` |
| `formNoValidate` | Optional | `boolean` |
| `formTarget` | Optional | `string` |
| `value` | Optional | `string \| number \| readonly string[]` |
| `defaultChecked` | Optional | `boolean` |
| `defaultValue` | Optional | `string \| number \| readonly string[]` |
| `suppressContentEditableWarning` | Optional | `boolean` |
| `accessKey` | Optional | `string` |
| `autoCapitalize` | Optional | `"off" \| "none" \| "on" \| "sentences" \| "words" \| "characters" \| (string & {})` |
| `autoFocus` | Optional | `boolean` |
| `contentEditable` | Optional | `Booleanish \| "inherit" \| "plaintext-only"` |
| `contextMenu` | Optional | `string` |
| `dir` | Optional | `string` |
| `draggable` | Optional | `Booleanish` |
| `enterKeyHint` | Optional | `"search" \| "enter" \| "done" \| "go" \| "next" \| "previous" \| "send"` |
| `hidden` | Optional | `boolean` |
| `spellCheck` | Optional | `Booleanish` |
| `translate` | Optional | `"yes" \| "no"` |
| `radioGroup` | Optional | `string` |
| `about` | Optional | `string` |
| `content` | Optional | `string` |
| `datatype` | Optional | `string` |
| `prefix` | Optional | `string` |
| `property` | Optional | `string` |
| `rel` | Optional | `string` |
| `resource` | Optional | `string` |
| `rev` | Optional | `string` |
| `typeof` | Optional | `string` |
| `vocab` | Optional | `string` |
| `autoCorrect` | Optional | `string` |
| `autoSave` | Optional | `string` |
| `itemProp` | Optional | `string` |
| `itemScope` | Optional | `boolean` |
| `itemType` | Optional | `string` |
| `itemID` | Optional | `string` |
| `itemRef` | Optional | `string` |
| `results` | Optional | `number` |
| `security` | Optional | `string` |
| `unselectable` | Optional | `"off" \| "on"` |
| `popover` | Optional | `"" \| "auto" \| "manual" \| "hint"` |
| `popoverTargetAction` | Optional | `"toggle" \| "show" \| "hide"` |
| `popoverTarget` | Optional | `string` |
| `inert` | Optional | `boolean` |
| `inputMode` | Optional | `"search" \| "text" \| "none" \| "tel" \| "url" \| "email" \| "numeric" \| "decimal"` |
| `is` | Optional | `string` |
| `exportparts` | Optional | `string` |

Removed from this component in 1.0 — `initialState`, `onAction`, `options`.

[Migration guide](../migration.md)
