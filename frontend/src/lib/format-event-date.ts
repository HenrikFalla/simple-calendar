export function formatEventDate(dateInput: string | Date) {
  const date = new Date(dateInput)
  const parts = new Intl.DateTimeFormat('nb-NO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Oslo',
  }).formatToParts(date)

  const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1)

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? ''

  const weekday = capitalize(get('weekday'))
  const day = get('day')
  const month = capitalize(get('month'))
  const year = get('year')

  return `${weekday} - ${day}. ${month} ${year}`
}
