/** Where the sun stands over Beirut: azimuth from north, clockwise, and height, both in radians. */
export function sunAt(when: Date): [azimuth: number, height: number] {
  const [lat, lon] = [33.8938, 35.5018]
  const rad = Math.PI / 180
  const d = when.getTime() / 864e5 - 10957.5 // days since 2000-01-01 12:00 UTC
  const g = (357.529 + 0.98560028 * d) * rad
  const l =
    (280.459 + 0.98564736 * d + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) *
    rad
  const e = (23.439 - 0.00000036 * d) * rad
  const ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l))
  const dec = Math.asin(Math.sin(e) * Math.sin(l))
  const hour = ((18.697374558 + 24.06570982441908 * d) * 15 + lon) * rad - ra
  const high = Math.asin(
    Math.sin(lat * rad) * Math.sin(dec) +
      Math.cos(lat * rad) * Math.cos(dec) * Math.cos(hour)
  )
  const az = Math.atan2(
    -Math.sin(hour),
    Math.tan(dec) * Math.cos(lat * rad) - Math.sin(lat * rad) * Math.cos(hour)
  )
  return [(az + 2 * Math.PI) % (2 * Math.PI), high]
}
