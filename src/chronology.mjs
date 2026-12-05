import catalog from './catalog.json' with { type: 'json' }
import { events } from './chronology-events.mjs'

export const titles = catalog.toSorted((a, b) => a.title.localeCompare(b.title, 'en'))
export const eventCount = events.length

const titlesById = new Map(titles.map(title => [title.id, title]))
const eventIds = new Set()
const coveredTitles = new Set()
const isYear = year => Number.isSafeInteger(year) && year !== 0

for (const event of events) {
  const { id, year, endYear, approximate, universe, outsideTime, productionIds, sources } = event
  const invalidDate = (year !== null && !isYear(year)) ||
    (endYear !== undefined && (!isYear(endYear) || year === null || endYear <= year)) ||
    (approximate !== undefined && (typeof approximate !== 'boolean' || year === null))
  const invalidTimeline = (outsideTime !== undefined && typeof outsideTime !== 'boolean') ||
    (universe !== undefined && (typeof universe !== 'string' || !universe.trim())) ||
    (outsideTime && (universe !== undefined || year !== null))

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || eventIds.has(id) ||
      !event.title.trim() || !event.snippet.trim() || invalidDate || invalidTimeline ||
      !productionIds.length || new Set(productionIds).size !== productionIds.length ||
      productionIds.some(id => !titlesById.has(id)) || !sources.length ||
      sources.some(({ label, url }) => !label.trim() || URL.parse(url)?.protocol !== 'https:')) {
    throw new Error('Invalid chronology event: ' + id)
  }

  eventIds.add(id)
  for (const id of productionIds) coveredTitles.add(id)
}

const missing = titles.filter(title => !coveredTitles.has(title.id))
if (missing.length) throw new Error('Missing chronology events for ' + missing.map(title => title.title).join(', '))

const formatNumber = new Intl.NumberFormat('en', { useGrouping: false })

function formatYear(year) {
  return formatNumber.format(Math.abs(year)) + (year < 0 ? ' BCE' : '')
}

function formatDate({ year, endYear, approximate, outsideTime }) {
  if (year === null) return outsideTime ? 'Outside time' : 'Year unknown'

  let date = formatYear(year)
  if (endYear !== undefined) {
    const start = endYear < 0 ? formatNumber.format(-year) : date
    const end = year < 0 && endYear > 0 ? formatYear(endYear) + ' CE' : formatYear(endYear)
    date = start + '–' + end
  }
  return approximate ? 'Approx. ' + date : date
}

function yearGroups(items) {
  const groups = Map.groupBy(items, event => event.year)
  return [...groups].sort(([a], [b]) => (a ?? Infinity) - (b ?? Infinity)).map(([year, events]) => ({
    year,
    label: year === null ? 'Year unknown' : formatYear(year),
    events: events.map(event => ({
      ...event,
      date: formatDate(event),
      productions: event.productionIds.map(id => titlesById.get(id))
    }))
  }))
}

const worlds = Map.groupBy(
  events.filter(event => event.universe),
  event => event.universe
)

export const sections = [
  {
    id: 'main-timeline',
    label: 'Main MCU timeline',
    worlds: [{ name: null, groups: yearGroups(events.filter(event => !event.universe && !event.outsideTime)) }]
  },
  {
    id: 'alternate-universes',
    label: 'Alternate universes',
    worlds: [...worlds].sort(([a], [b]) => a.localeCompare(b, 'en')).map(([name, items]) => ({
      name,
      groups: yearGroups(items)
    }))
  },
  {
    id: 'outside-time',
    label: 'Outside time',
    worlds: [{ name: null, groups: yearGroups(events.filter(event => event.outsideTime)) }]
  }
]
