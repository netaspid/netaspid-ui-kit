import type { Runtime } from '../runtime'
import type { Index } from '../model'
import { esc, icon, each } from './surface'

export function createSections(runtime: Runtime) {
  const { groups, linkTo, products, msg, drawAll, range, chip, base, txt, props, toggle, bar, colors, listen, scope, searchMatch } = runtime.surface
  const domainLinks = () =>
    `<div class="domainLinks">${each(groups, (k, g) => (g.scenario ? `<a href="${linkTo('group-' + k)}">${icon(g.icon)}${g.name}</a>` : ''))}</div>`
  const sectorLink = (n: string) =>
    `<a class="sectorLink" href="${linkTo('item-' + n)}">${runtime.cards.rowGroup(icon(products[n].icon!), '<b>' + products[n].title + '</b>')}${runtime.cards.rowGroup(msg("Open scenario"), icon('right'))}</a>`
  const labLink = (n: string, txt: string, ic = 'right') =>
    `<a class="uBtn" href="${linkTo('item-' + n)}">${txt}${icon(ic)}</a>`
  const appNames = [msg("Files"), msg("Load"), msg("Events")],
    appGlyphs = ['folder', 'cpu', 'bell']
  const funnel = (labels: string[], counts: number[]) =>
    drawAll(
      counts,
      (v, i) =>
        `<div class="funnelD"><small>${labels[i]}</small><div style="width:${Math.max(14, (v * 100) / Math.max(1, ...counts))}%;opacity:${1 - i * 0.1}">${v}</div></div>`,
    )
  const uptimeStrip = () =>
    `<div class="stripD" role="img" aria-label="30 ${msg("days")}. ${msg("Failure on the day")} 9, ${msg("no data per day")} 21">${drawAll(range(30), (i) => `<i title="${msg("Day")} ${i + 1} | ${i === 8 ? msg("failure") : i === 20 ? msg("no data") : msg("available")}" style="background:${i === 8 ? 'var(--badP)' : i === 20 ? 'var(--line)' : 'var(--goodP)'}"></i>`)}</div>`
  const thermometer = (v: number) =>
    `<div class="dialD" style="--sweep:${(v - 16) * 22.5}deg"><strong>${v}°</strong></div>`
  const productFigure = (ic: string, txt = '') => `<div class="figD">${icon(ic)}${txt}</div>`
  const logo = () => `<b class="brandD">${icon('compass')}${msg("North")}</b>`
  const benefits = () =>
    `<div class="gainsD">${drawAll(['shield', 'bolt', 'replica'], (ic, i) => runtime.cards.cell([msg("Access"), msg("Synchronization"), msg("Copies")][i], [msg("In roles"), msg("Right away"), msg("30 days")][i], '', ic))}</div>`
  const uptime = () =>
    runtime.cards.spacedRow(msg("Availability"), chip(msg("30 days"), 'neutral')) +
    uptimeStrip() +
    runtime.graphics.legend([msg("Online"), msg("Failure"), msg("No data")], ['var(--goodP)', 'var(--badP)', 'var(--line)'])
  const fixedProcesses = () =>
    runtime.equipment.utable(
      [msg("Process"), 'PID', 'CPU', msg("MB")],
      [
        ['Shell', 124, '2 %', 183],
        ['Index', 805, '17 %', 612],
        ['Sync', 943, '4 %', 87],
      ],
    )
  const sectorPreview = (n: string) =>
    ({
      DesktopShell: () =>
        `<div class="deskD mini">${runtime.cards.rowGroup(...appGlyphs.map(icon))}${runtime.cards.spacedRow(msg("Work"), icon('wifi'), '12:45')}</div>`,
      SalesDesk: () => funnel([msg("Applications"), msg("KP"), msg("Treaty"), msg("Deal")], [48, 26, 14, 6]),
      AlertConsole: () => uptime(),
      KnowledgeSite: () => logo() + productFigure('network', msg("Downtime networks")),
      LaunchPage: () => `<div class="heroD mini"><b>${msg("The cloud")}<br>${msg("team up")}</b>${base.art}</div>`,
      SmartHome: () => runtime.cards.spacedRow(thermometer(22), runtime.cards.rowGroup(icon('lamp'), icon('curtains'), icon('socket'))),
      CheckoutFlow: () => runtime.cards.fragment('ProductPrice') + txt(msg("Delivery"), '350 ₽'),
    } as Record<string, () => string>)[n]()
  const localAction = (val: string|number, txt: string, ico = '', active = false, off = false, extra = '') =>
    `<button type="button" class="localD" data-local="${val}" aria-pressed="${active}" ${off ? 'disabled' : ''} ${extra}>${ico ? icon(ico) : ''}${txt}</button>`
  const choiceList = (labels: string[], i: number, disabled = -1) =>
    runtime.cards.rowGroup(...labels.map((v, k) => localAction(k, v, '', k === i, k === disabled)))
  const rangeField = (name: string, v: number, suffix = '', min = 0, max = 100, extra = '') =>
    `<label class="scaleD">${name} <output>${v}${suffix}</output><input type="range" min="${min}" max="${max}" value="${v}" data-suffix="${suffix}" ${extra}></label>`
  const deviceState = (title: string, on: boolean) => runtime.cards.spacedRow(title, localAction(+!on, on ? msg("On.") : msg("Off."), 'power', !!on))
  const faq = () =>
    `<details><summary>${msg("How to transfer files")}?</summary>${msg("Drag the folder to the loading area")}.</details><details><summary>${msg("How to Invite Colleagues")}?</summary>${msg("Open access settings and select a role")}.</details>`
  const promotion = props.promotion
  const code = promotion?.code.trim() ?? ''
  const percent = promotion?.percent ?? 0
  const hasPromotion = code.length > 0 && code.length <= 24 && percent >= 0 && percent <= 100
  const matchesCode = (value: string) => hasPromotion && value.trim().toUpperCase() === code.toUpperCase()
  const couponState = {
    promo: props.initialState?.promo === true && hasPromotion,
    bad: props.initialState?.bad === true,
  }
  const leadState = { email: typeof props.initialState?.email === 'string' ? props.initialState.email : '' }
  const couponForm = () =>
    `<form class="formD" data-formd="code"><input aria-label="${msg("Promo code")}" placeholder="${msg("Enter the code")}" maxlength="24" required><button class="uBtn plain">${msg("Apply")}</button><output>${couponState.promo ? msg("Discount") + ' ' + percent + ' % ' + msg("applied") : couponState.bad ? msg("No code found") : ''}</output></form>`
  const leadForm = () =>
    `<form class="formD" data-formd="mail"><input aria-label="${msg("Mail")}" type="email" placeholder="name@example.org" value="${esc(leadState.email)}" required><button class="uBtn">${msg("Request")}</button><output></output></form>`
  const alerts = ['API | 82 %', msg("DB | 210 ms"), msg("Collector | no data")]
  const homeRooms = [msg("Living room"), msg("Kitchen"), msg("Bedroom")],
    homePics = ['sofa', 'kitchen', 'bed']
  function domainWidget(n: string, x: number|null = null): string {
    const v = x ?? 0,
      product = products[n],
      jump = (label: string) => labLink(product.relatedScenario!, label)
    let h = ''
    switch (n) {
      case 'WindowFrame':
        h = `<div class="windowD">${runtime.cards.spacedRow(runtime.cards.rowGroup(icon('folder'), msg("Files")), runtime.cards.rowGroup(localAction(v === 1 ? 0 : 1, '', 'minus', v === 1, false, `aria-label="${msg("Fold")}"`), localAction(v === 2 ? 0 : 2, '', 'maximize', v === 2, false, `aria-label="${msg("Deploy")}"`)))}${v === 1 ? '' : txt(msg("Projects"), msg("8 file")) + (v === 2 ? txt(msg("Archives"), msg("3 file")) : '')}</div>`
        break
      case 'Taskbar':
        h = runtime.cards.rowGroup(
          ...appNames.map((m, i) =>
            localAction(
              i,
              appGlyphs[i] === appGlyphs[v] ? m : '',
              appGlyphs[i],
              v === i,
              false,
              `aria-label="${m}"`,
            ),
          ),
          icon('wifi'),
          '12:45',
        )
        break
      case 'AppLauncher':
        h =
          `<div class="launchD">${drawAll([...appNames, msg("Settings")], (m, i) => localAction(i, m, [...appGlyphs, 'settings'][i], v === i))}</div>` +
          txt(msg("Selected"), [...appNames, msg("Settings")][v])
        break
      case 'SystemTray':
        h = runtime.cards.rowGroup(chip(msg("Network"), 'good', 'wifi'), icon('speaker'), icon('battery'), '82 %', '12:45')
        break
      case 'QuickSettings':
        h = toggle('Wi-Fi') + rangeField(msg("Brightness"), 70, '%')
        break
      case 'FileBrowser':
        h =
          runtime.cards.rowGroup(icon('folder'), msg("Projects"), icon('right'), [msg("Report"), msg("Assembly"), msg("Archive")][v]) +
          choiceList([msg("Report"), msg("Assembly"), msg("Archive")], v) +
          txt(msg("Size"), [msg("48 KB"), msg("3 MB"), msg("16 MB")][v])
        break
      case 'ProcessList':
        h = fixedProcesses()
        break
      case 'NotificationCenter':
        h =
          runtime.cards.spacedRow(msg("Update ready"), chip(v ? msg("Read it") : msg("New"), v ? 'neutral' : 'good')) +
          txt('12:45', msg("Installation delayed")) +
          localAction(1, msg("Read"), 'check', !!v, !!v)
        break
      case 'SnapLayout':
        h =
          `<div class="snapD" style="grid-template-columns:${['1fr 1fr', '2fr 1fr', '1fr 2fr'][v]}"><div>A</div><div>B</div></div>` +
          choiceList(['½ + ½', '⅔ + ⅓', '⅓ + ⅔'], v)
        break
      case 'DesktopSwitcher':
        h = choiceList([msg("Work"), msg("Personal")], v) + productFigure(v ? 'image' : 'folder', v ? msg("Gallery") : msg("Documents"))
        break
      case 'LeadCard':
        h = runtime.cards.spacedRow(runtime.cards.rowGroup(icon('target-user'), `<b>${msg("Oleleg")}</b>`), chip(msg("New"))) + txt(msg("Canal"), msg("Form on the site"))
        break
      case 'ContactCard':
        h =
          runtime.cards.rowGroup(`<span class="avatar" style="--av:var(--hi)">${msg("Iv")}</span>`, msg("Irina Volkova")) +
          txt(msg("Procurement"), localAction(+!v, v ? msg("Hide") : msg("Mail"), 'mail', !!v)) +
          (v ? 'irina@example.org' : '')
        break
      case 'CompanyProfile':
        h =
          runtime.cards.rowGroup(icon('building'), `<b>${msg("Quartz")}</b>`, chip('B2B', 'neutral')) +
          txt(msg("Responsible"), msg("Paul")) +
          txt(msg("At work"), msg("3 deal"))
        break
      case 'DealCard':
        h = txt(msg("Delivery"), chip(msg("KP"), 'neutral')) + runtime.cards.spacedRow('<strong>420 000 ₽</strong>', jump(msg("Open")))
        break
      case 'SalesFunnel':
        h = funnel([msg("Applications"), msg("KP"), msg("Treaty"), msg("Deal")], [48, 26, 14, 6])
        break
      case 'StageRail':
        h = choiceList([msg("Request"), msg("KP"), msg("Treaty")], v) + bar(((v + 1) * 100) / 3)
        break
      case 'TouchpointLog':
        h =
          txt(runtime.cards.rowGroup(icon('call'), '10:00'), msg("We discussed the price")) +
          txt(runtime.cards.rowGroup(icon('mail'), '12:20'), msg("CP sent out"))
        break
      case 'NextAction':
        h =
          runtime.cards.ticket(306, msg("Meeting | tomorrow 11:00"), msg("Anna"), v ? msg("Done") : msg("Plan"), !v) +
          localAction(+!v, v ? msg("Cancel") : msg("Complete"), 'check', !!v)
        break
      case 'LeadScore':
        h = txt(msg("Interest"), '78 / 100') + bar(78) + runtime.cards.rowGroup(chip(msg("Request by the KP")), chip(msg("Retryed visit"), 'neutral'))
        break
      case 'DuplicateReview':
        h =
          txt(msg("General mail"), 'a@example.org') +
          choiceList([msg("Anna And."), msg("Anna Ivanova")], v) +
          txt(msg("Priority"), msg("Recording №") + (v + 1))
        break
      case 'AlertInbox':
        h = drawAll(alerts, (m, k) =>
          runtime.cards.spacedRow(chip(['P2', 'P1', '?'][k], ['warn', 'bad', 'neutral'][k]), localAction(k, m, '', k === v)),
        )
        break
      case 'SloBudget':
        h = txt('SLO 99,9 %', msg("30 days")) + bar(65, colors[1]) + txt(msg("It’s left"), msg("28,08 from 43,2 min"))
        break
      case 'UptimeStrip':
        h = uptime()
        break
      case 'ServiceMap':
        h =
          runtime.cards.rowGroup(chip(msg("Gateway")), icon('right'), chip('API', 'warn'), icon('right'), chip(msg("DB"), 'bad')) +
          txt(msg("Response BD"), msg("210 ms"))
        break
      case 'TraceWaterfall':
        h = drawAll(
          [
            [msg("Request"), 0, 218],
            ['API', 8, 184],
            ['SQL', 22, 110],
            [msg("Cache"), 28, 24],
          ],
          ([label, l, d]) =>
            `<div class="spanD"><span>${label}</span><div><i style="margin-left:${Number(l) / 2.18}%;width:${Number(d) / 2.18}%"></i></div>${d} ${msg("ms")}</div>`,
        )
        break
      case 'MetricQuery':
        h =
          choiceList(['avg', 'p95', 'p99'], x ?? 2) +
          `<code>${['avg', 'p95', 'p99'][x ?? 2]}(api.duration_ms)</code>`
        break
      case 'SilenceRule':
        h =
          txt(msg("API | 30 min"), chip(v ? msg("Pause") : msg("Actively"), v ? 'warn' : 'good')) +
          localAction(+!v, v ? msg("Resume") : msg("Pause"), 'bell', !!v)
        break
      case 'OnCallRoster':
        h = txt(msg("09 to 21 | MSK"), msg("Anna")) + txt(msg("Reserve"), msg("Michael")) + bar(52)
        break
      case 'ThresholdBand':
        h =
          txt('CPU | 82 %', chip(msg("Tall"), 'warn')) +
          '<div class="bandD">' +
          runtime.cards.tape([
            [msg("Norma, p.p."), 70, colors[1]],
            [msg("Tall"), 20, 'var(--warnP)'],
            [msg("Risk"), 10, 'var(--badP)'],
          ]) +
          '</div>' +
          txt(msg("Threshold"), msg("70 % and 90 %"))
        break
      case 'DataFreshness':
        h =
          txt(msg("Node 03"), chip(msg("Obsolete"), 'warn', 'clock')) +
          txt(msg("Last measurement"), msg("4 min")) +
          txt(msg("Admission"), msg("1 min"))
        break
      case 'SiteHeader':
        h = runtime.cards.spacedRow(logo(), jump(msg("Journal")))
        break
      case 'MegaMenu':
        h = localAction(+!v, msg("Resources"), 'menu', !v) + (!v ? runtime.cards.rowGroup(jump(msg("Articles")), jump(msg("Assistance"))) : '')
        break
      case 'ArticleCard':
        h = productFigure('network', msg("Engineering | 4 min")) + runtime.cards.spacedRow(`<b>${msg("Downtime networks")}</b>`, jump(msg("Read")))
        break
      case 'PageContents':
        h =
          choiceList([msg("Introduction"), msg("Calculation"), msg("Outcome")], v) +
          [msg("Data volume"), msg("Peak load"), msg("Capacity reserve")][v]
        break
      case 'SiteSearch':
        h = `<form class="formD" data-formd="search"><input aria-label="${msg("Search by article")}" placeholder="${msg("Networks")}"><button class="uBtn">${msg("Find it")}</button><output></output></form>`
        break
      case 'LanguageMenu':
        h = choiceList([msg("Russian"), 'English'], v) + [msg("My projects"), 'My projects'][v]
        break
      case 'MediaCarousel':
        h =
          productFigure(['image', 'map', 'cloud'][v]) +
          runtime.cards.spacedRow(localAction((v + 2) % 3, msg("Get back"), 'left'), v + 1 + ' / 3', localAction((v + 1) % 3, msg("Next"), 'right'))
        break
      case 'CookiePreferences':
        h = toggle(msg("Required"), true, 'switch', 'disabled') + toggle(msg("Analytics"), false)
        break
      case 'SiteFooter':
        h =
          runtime.cards.spacedRow(logo(), '© 2026') +
          runtime.cards.rowGroup(msg("Journal"), msg("Archive"), msg("Contacts")) +
          '<small>hello@example.org</small>'
        break
      case 'ReadingProgress':
        h = txt(msg("Downtime networks"), '65 %') + bar(65) + `<small>${msg("It’s still around")} 2 ${msg("min")}</small>`
        break
      case 'HeroSection':
        h = sectorPreview('LaunchPage') + jump(msg("Select a tariff"))
        break
      case 'FeatureGrid':
        h = benefits()
        break
      case 'BentoFeature':
        h = `<div class="bentoD">${productFigure('cloud') + runtime.cards.cell(msg("Availability"), '99,9 %') + runtime.cards.cell(msg("Volume"), msg("1 TB"))}</div>`
        break
      case 'PricingCard':
        h = txt(msg("Team"), msg("990 ₽ / mo.")) + runtime.cards.rowGroup(chip(msg("10 place")), chip(msg("1 TB"), 'neutral')) + jump(msg("Plans"))
        break
      case 'BillingCycle':
        h = choiceList([msg("A month"), msg("Year")], v) + txt(v ? msg("Payment per year") : msg("A month"), v ? '9 900 ₽' : '990 ₽')
        break
      case 'PlanComparison':
        h = runtime.equipment.utable(
          [msg("Tariff"), msg("Places"), msg("Disk space")],
          [
            [msg("Basic"), 1, msg("100 GB")],
            [msg("Team"), 10, msg("1 TB")],
          ],
        )
        break
      case 'Testimonial':
        h =
          `<div class="labQuote">«${msg("The whole project now lies in one place")}»</div>` +
          txt(msg("Review"), msg("Designer"))
        break
      case 'FaqList':
        h = faq()
        break
      case 'LeadForm':
        h = leadForm()
        break
      case 'CallToAction':
        h = `<b>14 ${msg("daylight")}</b><small>${msg("No credit card")}</small>` + jump(msg("Try it"))
        break
      case 'RoomCard':
        h = runtime.cards.statistics(runtime.cards.cell(msg("Living room"), '22 °C', msg("Included 2 device"), 'sofa'))
        break
      case 'FloorPlan':
        h = `<div class="floorD">${drawAll(homeRooms, (m, i) => localAction(i, m, homePics[i], i === v))}</div>`
        break
      case 'LightControl':
        h = toggle(msg("Torsher"), true, 'switch', 'data-torch') + rangeField(msg("Brightness"), 64, '%', 1)
        break
      case 'Thermostat':
        h =
          runtime.cards.spacedRow(thermometer(x ?? 22), `<small>${msg("In the room")} 21 °C</small>`) +
          rangeField(msg("Purpose"), x ?? 22, ' °C', 16, 28, 'data-dial')
        break
      case 'BlindControl':
        h = productFigure('curtains') + rangeField(msg("Open"), 50, '%')
        break
      case 'OutletTile':
        h = deviceState(msg("Rosetta"), Boolean(x ?? 1)) + txt(msg("Power"), (x ?? 1) ? msg("46 Tue") : msg("0 Tue"))
        break
      case 'ClimateSensor':
        h = runtime.cards.statistics(
          runtime.cards.cell(msg("Air"), '22 °C', '', 'temperature'),
          runtime.cards.cell(msg("Moisture"), '48 %', '', 'humidity'),
          runtime.cards.cell('CO₂', '610', 'ppm'),
        )
        break
      case 'ScenePreset':
        h =
          txt(msg("Evening at home"), chip(v ? msg("Active") : msg("Ready"), v ? 'good' : 'neutral')) +
          localAction(+!v, v ? msg("Get out of the scene") : msg("Launch it"), 'scene', !!v)
        break
      case 'AutomationRule':
        h = toggle(msg("After sunset")) + runtime.cards.rowGroup(icon('graphite'), icon('right'), icon('lamp'), msg("Turn on the lights"))
        break
      case 'EnergyMeter':
        h = txt(msg("One day"), msg("8,4 kW | h")) + runtime.panels.editSample(msg("Columns"))
        break
      case 'ProductCard':
        h = productFigure('cable', msg("Cable DAC")) + runtime.cards.spacedRow('<b>2 400 ₽</b>', jump(msg("Select")))
        break
      case 'VariantPicker':
        h = choiceList([msg("1 m"), msg("2 m"), msg("3 m | no")], v, 2) + txt(msg("Price"), runtime.storefront.formatPrice(2400 + v * 500))
        break
      case 'RatingBreakdown':
        h =
          txt(msg("4,8 from 5"), msg("50 scores")) +
          drawAll([42, 6, 2], (v, i) => `<div class="spanD">${5 - i} ★${bar(v * 2)}${v}</div>`)
        break
      case 'WishlistButton':
        h = localAction(+!v, v ? msg("In the elect") : msg("In the elect"), 'heart', !!v) + txt(msg("Goods"), 3 + v)
        break
      case 'MiniCart':
        h = txt(msg("Cable × 1"), '2 400 ₽') + txt('SFP × 1', '4 200 ₽') + txt(msg("Summing up"), '6 600 ₽')
        break
      case 'PromoCode':
        h = couponForm()
        break
      case 'DeliveryChoice':
        h = choiceList([msg("Pickup"), msg("Courier")], v) + txt(v ? msg("Tomorrow") : msg("Today"), v ? '350 ₽' : msg("Free of charge"))
        break
      case 'PickupPoint':
        h = productFigure('pin-map', msg("Item №03")) + txt('10:00 to 21:00', msg("400 m")) + `<small>${msg("el")}. ${msg("Forest")}, 12</small>`
        break
      case 'OrderSummary':
        h =
          txt(msg("Goods"), '2 400 ₽') +
          txt(msg("Discount"), '−240 ₽') +
          txt(msg("Delivery"), '350 ₽') +
          txt(msg("Total"), '2 510 ₽')
        break
      case 'OrderTracker':
        h = choiceList([msg("Assembled"), msg("On the way"), msg("Issued")], x ?? 1) + bar((((x ?? 1) + 1) * 100) / 3)
        break
      default:
        throw Error('Missing component ' + n)
    }
    return `<div class="patternL domainD" data-domain="${n}">${h}</div>`
  }
  listen(scope, 'click', (e) => {
    const b = e.target.closest<HTMLElement>('[data-local]')
    if (!b) return
    const root = b.closest<HTMLElement>('[data-domain]'),
      par = root!.parentElement,
      ind = [...root!.querySelectorAll<HTMLButtonElement>('button')].indexOf(b as HTMLButtonElement)
    par!.innerHTML = domainWidget(root!.dataset.domain!, +b.dataset.local!)
    par!.querySelectorAll<HTMLButtonElement>('button')[ind]?.focus({ preventScroll: true })
  })
  listen(scope, 'submit', (e) => {
    const el = e.target
    if (!el.dataset.formd) return
    e.preventDefault()
    const val = el.querySelector<HTMLInputElement>('input')!.value.trim(),
      out = el.querySelector<HTMLElement>('output')
    if (el.dataset.formd === 'code') {
      couponState.promo = matchesCode(val)
      couponState.bad = !couponState.promo
      out!.textContent = couponState.promo ? `${msg("Discount")} ${percent} % ${msg("applied")}` : msg("No code found")
    }
    if (el.dataset.formd === 'mail') {
      leadState.email = val
      out!.textContent = msg("Mail listed")
      el.querySelector<HTMLButtonElement>('button')!.disabled = true
    }
    if (el.dataset.formd === 'search')
      out!.textContent =
        runtime.alertConsole.articles
          .map((v) => v[0])
          .filter((v) => searchMatch(v, val))
          .join(' | ') || msg("No match")
  })
  listen(scope, 'input', (e) => {
    const el = e.target
    if (el.hasAttribute('data-torch'))
      el.closest<HTMLElement>('[data-domain]')!.querySelector<HTMLInputElement>('[type=range]')!.disabled = !el.checked
    if (!el.hasAttribute('data-suffix')) return
    el.closest<HTMLElement>('label')!.querySelector<HTMLElement>('output')!.textContent = el.value + el.dataset.suffix
    if (el.hasAttribute('data-dial'))
      el.closest<HTMLElement>('[data-domain]')!.querySelector<HTMLElement>('.dialD')!.outerHTML = thermometer(+el.value)
  })
  return { domainWidget, fixedProcesses, appGlyphs, appNames, rangeField, funnel, alerts, uptime, productFigure, logo, benefits, faq, homeRooms, homePics, thermometer, hasPromotion, percent, code, matchesCode, couponState, leadState }
}
