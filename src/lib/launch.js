// Explicit offset keeps the launch simultaneous in every visitor's timezone.
export const launchDate = '2026-12-07T08:00:00-03:00'
export const launchTimestamp = Date.parse(launchDate)
export function remainingTime(now = Date.now()) {
  const total = Math.max(0, Math.ceil((launchTimestamp - now) / 1000))
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    finished: total === 0,
  }
}
