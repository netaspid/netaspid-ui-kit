import { Button } from '../base/actions/Button'
import { Progress } from '../base/display/Progress'
import { Status } from '../base/display/Status'
import { Checkbox } from '../base/fields/Checkbox'
import { Icon } from '../base/icons/Icon'
import { Segments } from '../controls/Choices'
import { useToggle } from '../hooks/useValue'
import { useLocale } from '../locale/useLocale'
import type {
  Device,
  DeviceInfoProps,
  HealthProps,
  Level,
  RAIDProps,
  Rack,
  ReplicationProps,
  TopologyProps,
} from './types'
import { useEnclosure, useRAID, useTopology } from './useDevices'

function summary(device: Device, t: (key: string) => string) {
  return (
    <Status
      tone={device.status === 'online' ? 'success' : device.status === 'warning' ? 'warning' : 'danger'}
    >
      {t(device.status)}
    </Status>
  )
}

export function DeviceInfo({ device }: DeviceInfoProps) {
  const { locale, translate: t } = useLocale()
  return (
    <article className="ns-panel" lang={locale}>
      <div className="ns-row">
        {device.icon && <Icon name={device.icon} />}
        <strong>{device.name}</strong>
        {summary(device, t)}
      </div>
      {device.details}
      {device.capacity !== undefined && (
        <span>
          {device.capacity.toLocaleString(locale)} {device.unit}
        </span>
      )}
      {device.used !== undefined &&
        device.capacity !== undefined &&
        (device.used >= 0 && device.used <= device.capacity ? (
          <Progress label={t('Used')} max={device.capacity} value={device.used} />
        ) : (
          <span role="alert">{t('Invalid capacity')}</span>
        ))}
    </article>
  )
}

export function Enclosure(props: Rack) {
  const { id, change, device } = useEnclosure(props)
  const { translate: t } = useLocale()
  return (
    <fieldset className="ns-panel">
      <legend>{props.label}</legend>
      {props.devices.length ? (
        <div className="ns-grid">
          {props.devices.map((node) => (
            <Button
              variant="secondary"
              key={node.id}
              aria-pressed={node.id === id}
              onClick={() => change(node.id)}
            >
              {node.name} {summary(node, t)}
            </Button>
          ))}
        </div>
      ) : (
        t('No devices')
      )}
      {device && <DeviceInfo device={device} />}
    </fieldset>
  )
}

export function Topology(props: TopologyProps) {
  const { label, links } = props
  const { disabled, toggleLink } = useTopology(props)
  const { locale, translate: t } = useLocale()
  return (
    <fieldset className="ns-panel">
      <legend>{label}</legend>
      {!links.length && t('No connections')}
      {links.map((link) => {
        const enabled = link.online && !disabled.includes(link.id)
        return (
          <div key={link.id} className="ns-row">
            <Checkbox
              label={link.from + ' → ' + link.to}
              disabled={!link.online}
              checked={enabled}
              onChange={() => toggleLink(enabled, link)}
            />
            <output>
              {enabled ? t('Online') : t('Offline')} {enabled && link.speed?.toLocaleString(locale)}{' '}
              {enabled && link.unit}
            </output>
          </div>
        )
      })}
    </fieldset>
  )
}

export function RAID(props: RAIDProps) {
  const { disks, unit } = props
  const { level, change, allowed, count, valid } = useRAID(props)
  const { locale, translate: t } = useLocale()
  return (
    <section className="ns-panel">
      <Segments
        label={t('RAID level')}
        options={allowed}
        value={level}
        onChange={(choice) => change(choice as Level)}
      />
      {valid ? (
        <output>
          {t('Usable capacity')} {(count * Math.min(...disks)).toLocaleString(locale)} {unit}
        </output>
      ) : (
        <span role="alert">{t('Unsupported disk configuration')}</span>
      )}
    </section>
  )
}

export function Replication({ label, progress, ...props }: ReplicationProps) {
  const [running, toggle] = useToggle(props, false)
  const { translate: t } = useLocale()
  return (
    <section className="ns-panel">
      <Progress label={label} value={progress} />
      <Button disabled={progress >= 100} aria-pressed={running} onClick={toggle}>
        {t(running ? 'Pause' : 'Start')}
      </Button>
    </section>
  )
}

export function Health({ devices, label }: HealthProps) {
  const issues = devices.filter((item) => item.status !== 'online')
  return (
    <details className="ns-panel">
      <summary>
        {label} ({issues.length})
      </summary>
      {issues.map((device) => (
        <DeviceInfo key={device.id} device={device} />
      ))}
    </details>
  )
}
