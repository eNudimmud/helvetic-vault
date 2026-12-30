import type { booking } from './i18n/booking'
import type { Lang } from './site.config'

type Text = typeof booking.fr
type Service = Record<Lang, string> & {
  id: number
  price: string
  duration: number
}
type Receipt = {
  state: string
  title: string
  start: number
  calendar: string
  notice: string
}
type View = {
  start: number
  title: string
  slots: number[]
  service: number
  price: string
}

export function mount(root: HTMLElement) {
  const token = new URLSearchParams(location.hash.slice(1)).get('manage')
  if (token) history.replaceState(null, '', location.pathname)
  const base = root.dataset.url
  if (!base) return
  window.addEventListener('hashchange', () => {
    if (location.hash.startsWith('#manage=')) location.reload()
  })
  const lang = root.dataset.lang as Lang
  const c = JSON.parse(root.dataset.text!) as Text
  const get = <T extends HTMLElement = HTMLElement>(s: string) =>
    root.querySelector<T>(s)!
  const form = get<HTMLFormElement>('form')
  const type = get<HTMLSelectElement>('[name=service]')
  const day = get<HTMLSelectElement>('[name=day]')
  const hour = get<HTMLSelectElement>('[name=time]')
  const confirm = get<HTMLButtonElement>('#confirm')
  const back = get<HTMLButtonElement>('#back')
  const existing = get('#existing')
  const review = get('#review')
  const retry = get('#retry')
  const slots = get('#slots')
  const status = get('#booking-status')
  const calendar = get<HTMLAnchorElement>('#calendar')
  const timeZone = 'Europe/Zurich'
  const locale = { fr: 'fr-CH', de: 'de-CH', en: 'en-GB' }[lang]
  const dayFormatter = new Intl.DateTimeFormat(locale, {
    dateStyle: 'full',
    timeZone,
  })
  const clock = new Intl.DateTimeFormat(locale, {
    timeStyle: 'short',
    timeZone,
    hour12: false,
  })
  const showDay = (s: number) => dayFormatter.format(s * 1000)
  const showHour = (s: number) => clock.format(s * 1000)
  const show = (s: number) =>
    showDay(s) + ' · ' + showHour(s) + ' · Europe/Zurich'
  const label = (s: Service) =>
    [s[lang], s.duration + ' min', s.price].filter(Boolean).join(' · ')
  let services: Service[] = []
  let times: number[] = []
  let current: View | undefined
  let requestId = ''
  let payload: Record<string, unknown> = {}
  class ApiError extends Error {}
  async function request<T>(path: string, body?: unknown): Promise<T> {
    const res = await fetch(base + path, {
      method: body ? 'POST' : 'GET',
      credentials: 'omit',
      ...(body
        ? {
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
          }
        : {}),
      signal: AbortSignal.timeout(12000),
      cache: 'no-store',
      referrerPolicy: 'no-referrer',
    })
    const data = await res.json()
    if (!res.ok) throw new ApiError(data.error)
    return data
  }
  function fail(e: unknown, saving = false) {
    const code = e instanceof ApiError ? e.message : ''
    const known = [
      'invalid',
      'unavailable',
      'limited',
      'expired',
      'forbidden',
    ].includes(code)
    status.textContent = known
      ? c[code as keyof Text]
      : saving
        ? c.uncertain
        : c.offline
    retry.hidden =
      code === 'expired' || code === 'forbidden' || (saving && !known)
    status.focus()
  }
  function updateHours() {
    hour.replaceChildren(new Option(c.choose, ''))
    for (const t of times)
      if (showDay(t) === day.value) hour.add(new Option(showHour(t), String(t)))
  }
  function render(list: number[]) {
    times = list.filter((s) => s !== current?.start)
    day.replaceChildren(
      new Option(c.choose, ''),
      ...Array.from(new Set(times.map(showDay)), (d) => new Option(d, d)),
    )
    updateHours()
    status.textContent = times.length ? '' : c.empty
    slots.hidden = !times.length
    form.hidden = false
  }
  async function loadTimes() {
    slots.hidden = true
    if (!type.value) return
    type.disabled = true
    retry.hidden = true
    status.textContent = c.load
    try {
      render(
        (
          await request<{ slots: number[] }>(
            '/slots?service=' + encodeURIComponent(type.value),
          )
        ).slots,
      )
    } catch (e) {
      fail(e)
    } finally {
      type.disabled = false
    }
  }
  async function load() {
    retry.hidden =
      review.hidden =
      form.hidden =
      existing.hidden =
      slots.hidden =
        true
    status.textContent = c.load
    try {
      if (token) {
        current = await request<View>('/manage', { token, action: 'view' })
        existing.hidden = false
        get('#existing p').textContent = [
          current.title,
          current.price,
          show(current.start),
        ]
          .filter(Boolean)
          .join(' · ')
        get<HTMLFieldSetElement>('fieldset').disabled = true
        get('fieldset').hidden = true
        type.disabled = true
        type.parentElement!.hidden = true
        render(current.slots)
      } else {
        services = (await request<{ services: Service[] }>('/services'))
          .services
        type.replaceChildren(
          new Option(c.choose, ''),
          ...services.map((s) => new Option(label(s), String(s.id))),
        )
        status.textContent = services.length ? '' : c.empty
        form.hidden = !services.length
        if (services.length === 1) {
          type.selectedIndex = 1
          await loadTimes()
        }
      }
    } catch (e) {
      fail(e)
    }
  }
  day.onchange = updateHours
  type.onchange = loadTimes
  form.oninput = () => {
    requestId = ''
  }
  function check(cancel: boolean) {
    const fields = new FormData(form)
    const start = Number(hour.value)
    requestId ||= crypto.randomUUID()
    const selected = services.find((s) => s.id === Number(type.value))
    payload = token
      ? { action: cancel ? 'cancel' : 'change', token, start }
      : {
          service: type.value,
          title: selected?.[lang],
          duration: selected?.duration,
          price: selected?.price,
          name: fields.get('name'),
          email: fields.get('email'),
          need: fields.get('need'),
          website: fields.get('website'),
          requestId,
          start,
          lang,
          consent: fields.has('consent'),
        }
    get('#review p').textContent = (
      token
        ? [
            current!.title,
            show(current!.start),
            cancel ? '' : '→ ' + show(start),
          ]
        : [
            type.selectedOptions[0].text,
            show(start),
            fields.get('name'),
            fields.get('email'),
            fields.get('need'),
          ]
    )
      .filter(Boolean)
      .join('\n')
    confirm.textContent = cancel ? c.sure : token ? c.change : c.ok
    status.textContent = ''
    form.hidden = existing.hidden = retry.hidden = true
    review.hidden = false
    get('#review h2').focus()
  }
  form.onsubmit = (e) => {
    e.preventDefault()
    check(false)
  }
  get('#cancel').onclick = () => check(true)
  back.onclick = () => {
    review.hidden = true
    form.hidden = false
    existing.hidden = !token
    ;(token ? get('#cancel') : type).focus()
  }
  confirm.onclick = async () => {
    confirm.disabled = back.disabled = true
    status.textContent = c.pending
    try {
      const r = await request<Receipt>(
        token ? '/manage' : '/reservations',
        payload,
      )
      if (!r.calendar || !['confirmed', 'cancelled'].includes(r.state))
        throw new Error()
      review.hidden = retry.hidden = true
      if (r.state === 'cancelled') status.textContent = c.cancelled
      else {
        status.textContent = [
          token ? c.success : c.receipt,
          r.title,
          show(r.start),
          c.queued,
        ].join('\n\n')
        calendar.href = URL.createObjectURL(
          new Blob([r.calendar], { type: 'text/calendar' }),
        )
        calendar.hidden = false
      }
      status.focus()
    } catch (e) {
      fail(e, true)
      if (
        e instanceof ApiError &&
        ['expired', 'unavailable', 'forbidden'].includes(e.message)
      )
        review.hidden = true
    } finally {
      confirm.disabled = back.disabled = false
    }
  }
  retry.onclick = load
  load()
}
