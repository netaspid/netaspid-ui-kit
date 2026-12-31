import { Button } from '../base/actions/Button'
import { Avatar } from '../base/display/Avatar'
import { Progress } from '../base/display/Progress'
import { ColorPicker } from '../base/fields/ColorPicker'
import { Slider } from '../base/fields/Slider'
import { Icon } from '../base/icons/Icon'
import { useToggle, useValue } from '../hooks/useValue'
import { useLocale } from '../locale/useLocale'
import type {
  AspectProps,
  Choices,
  ComparisonProps,
  IconsProps,
  IndeterminateProgressProps,
  KeysProps,
  MeterProps,
  ProgressRingProps,
  QuoteProps,
  SampleProps,
  TotalsProps,
} from './types'
import { totalValue } from './values'

export function Avatars(props: Choices) {
  const [active, change] = useValue(props, '')
  return (
    <section aria-label={props.label} className="ns-row">
      {props.options.map((name) => (
        <Avatar key={name} name={name} onClick={props.disabled ? undefined : () => change(name)} />
      ))}
      <output>{active}</output>
    </section>
  )
}

export function Swatches(props: Choices) {
  const [color, change] = useValue(props, props.options[0] ?? '#145BFA')
  return (
    <div className="ns-stack">
      <ColorPicker
        disabled={props.disabled}
        label={props.label}
        value={color}
        onChange={(e) => change(e.target.value)}
      />
      <div className="ns-row">
        {props.options.map((key) => (
          <Button
            variant="secondary"
            key={key}
            disabled={props.disabled}
            aria-pressed={key === color}
            onClick={() => change(key)}
          >
            <span aria-hidden style={{ color: key }}>
              ■
            </span>
            {key}
          </Button>
        ))}
      </div>
    </div>
  )
}

export function Gradient(props: Choices) {
  return (
    <div className="ns-stack">
      <div
        style={{ height: 32, backgroundImage: 'linear-gradient(to right,' + props.options.join(',') + ')' }}
      />
      <Swatches {...props} />
    </div>
  )
}

export function Icons(props: IconsProps) {
  const [active, change] = useValue(props, props.icons[0])
  return (
    <fieldset className="ns-panel">
      <legend>{props.label}</legend>
      <div className="ns-row">
        {props.icons.map((icon) => (
          <Button key={icon} aria-pressed={active === icon} variant="secondary" onClick={() => change(icon)}>
            <Icon name={icon} label={icon} />
          </Button>
        ))}
      </div>
    </fieldset>
  )
}

export function Aspect({ label, children, ratio = '16/9', ...props }: AspectProps) {
  const [expanded, toggle] = useToggle(props, false)
  return (
    <div className="ns-stack">
      <div style={{ aspectRatio: ratio, width: expanded ? '100%' : '60%', overflow: 'auto' }}>{children}</div>
      <Button aria-expanded={expanded} onClick={toggle}>
        {label}
      </Button>
    </div>
  )
}

export function Quote({ label, children, ...props }: QuoteProps) {
  const [expanded, toggle] = useToggle(props, false)
  return (
    <div className="ns-stack">
      <blockquote
        style={expanded ? undefined : { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
      >
        {children}
      </blockquote>
      <Button aria-expanded={expanded} onClick={toggle}>
        {label}
      </Button>
    </div>
  )
}

export function Keys({ label, keys }: KeysProps) {
  return (
    <span className="ns-row">
      {label}
      {keys.map((key, i) => (
        <kbd key={i}>{key}</kbd>
      ))}
    </span>
  )
}

export function Meter({ label, value, max = 100, unit = '' }: MeterProps) {
  const { locale } = useLocale()
  return (
    <div className="ns-stack">
      <Progress label={label} value={value} max={max} />
      <output>
        {value.toLocaleString(locale)} {unit}
      </output>
    </div>
  )
}

export function Sample({ label, children, ...props }: SampleProps) {
  const [value, change] = useValue(props, 16)
  const { property } = props
  return (
    <div className="ns-stack">
      <Slider
        label={label}
        min={0}
        max={100}
        unit={property === 'opacity' ? '%' : 'px'}
        value={value}
        onChange={(e) => change(e.target.valueAsNumber)}
      />
      <div
        style={{
          borderRadius: property === 'radius' ? value : 0,
          opacity: property === 'opacity' ? value / 100 : 1,
          fontSize: property === 'size' ? value : undefined,
          padding: property === 'gap' ? value : 8,
          border: 'solid currentColor',
          borderWidth: property === 'stroke' ? value : 1,
        }}
      >
        {children ?? label}
      </div>
    </div>
  )
}

export function Comparison({ label, before, after, ...props }: ComparisonProps) {
  const [both, toggle] = useToggle(props, true)
  return (
    <section className="ns-panel">
      <Button aria-pressed={both} onClick={toggle}>
        {label}
      </Button>
      <div className="ns-grid">
        {both && <del>{before}</del>}
        <ins>{after}</ins>
      </div>
    </section>
  )
}

export function Totals({ label, items, ...props }: TotalsProps) {
  const [chosen, change] = useValue(props, '')
  const sum = totalValue(items)
  return (
    <section className="ns-panel">
      <strong>{label}</strong>
      {items.map((item) => (
        <div key={item.name} className="ns-row">
          <Button variant="secondary" aria-pressed={chosen === item.name} onClick={() => change(item.name)}>
            {item.name}
          </Button>
          <Progress label={item.name} value={item.value} max={sum} />
        </div>
      ))}
    </section>
  )
}

export function IndeterminateProgress({ label }: IndeterminateProgressProps) {
  return (
    <label className="ns-progress">
      {label}
      <progress aria-label={label} />
    </label>
  )
}

export function ProgressRing({ label, value, max = 100 }: ProgressRingProps) {
  const { locale, translate: t } = useLocale()
  if (!Number.isFinite(value) || !Number.isFinite(max) || max <= 0 || value < 0 || value > max)
    return <span role="alert">{t('Invalid progress')}</span>
  const ratio = value / max
  return (
    <div
      className="ns-row"
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
    >
      <svg aria-hidden width={56} height={56} viewBox="0 0 56 56">
        <circle cx="28" cy="28" r="23" stroke="var(--ui-color-border)" strokeWidth="6" fill="none" />
        <circle
          cx="28"
          cy="28"
          r="23"
          stroke="var(--ui-color-accent)"
          strokeWidth="6"
          fill="none"
          pathLength={100}
          strokeDasharray={ratio * 100 + ' 100'}
          transform="rotate(-90 28 28)"
        />
      </svg>
      {label} {new Intl.NumberFormat(locale, { style: 'percent' }).format(ratio)}
    </div>
  )
}
