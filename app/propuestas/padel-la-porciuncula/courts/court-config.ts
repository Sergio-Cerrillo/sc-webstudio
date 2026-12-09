export type CourtSport = "padel" | "tennis"
export type Vector = [number, number, number]
export type CourtMark = [x: number, z: number, width: number, length: number]

export interface CourtConfig {
  sport: CourtSport
  width: number
  length: number
  height: number
  apron: number
  surface: string
  markings: CourtMark[]
  positions: Vector[]
  camera: Vector
  lighting: { ambient: number; key: number; flood: number; dim: number }
}

function markings(width: number, length: number, service: number, singles = width): CourtMark[] {
  const line = 0.05
  if (singles === width) return [[0, -service, width, line], [0, service, width, line], [0, 0, line, 2 * service + 0.4]]
  return [
    ...[-1, 1].flatMap((side): CourtMark[] => [
      [0, side * (length / 2 - line / 2), width, line],
      [side * (width / 2 - line / 2), 0, line, length],
      [0, side * service, singles, line],
      [side * (singles / 2 - line / 2), 0, line, length],
      [0, side * (length / 2 - 0.1), line, 0.1],
    ]),
    [0, 0, line, 2 * service],
  ]
}

function grid(columns: number, rows: number, pitchX: number, pitchZ: number): Vector[] {
  return Array.from({ length: columns * rows }, (_, index) => [
    (index % columns - (columns - 1) / 2) * pitchX,
    0,
    (Math.floor(index / columns) - (rows - 1) / 2) * pitchZ,
  ])
}

const lighting = { ambient: 1.15, key: 2, flood: 0.38, dim: 0.16 }

export const courtConfigs: Record<CourtSport, CourtConfig> = {
  padel: {
    sport: "padel", width: 10, length: 20, height: 6.3, apron: 0.34,
    surface: "#204b9f", markings: markings(10, 20, 6.95),
    positions: grid(5, 2, 13.5, 24),
    camera: [0.58, 0.93, 1.12], lighting,
  },
  tennis: {
    sport: "tennis", width: 10.97, length: 23.77, height: 7.4, apron: 2.4,
    surface: "#292b2d", markings: markings(10.97, 23.77, 6.4, 8.23),
    positions: grid(2, 1, 18.6, 31),
    camera: [0.59, 0.86, 1.19], lighting: { ...lighting, flood: 0.22 },
  },
}

export function courtBounds(config: CourtConfig) {
  const halfWidth = config.width / 2 + config.apron + 2.5
  const halfLength = config.length / 2 + config.apron + 2.5
  const left = Math.min(...config.positions.map(([x]) => x)) - halfWidth
  const right = Math.max(...config.positions.map(([x]) => x)) + halfWidth
  const front = Math.min(...config.positions.map(([, , z]) => z)) - halfLength
  const back = Math.max(...config.positions.map(([, , z]) => z)) + halfLength
  return { left, right, front, back, center: [(left + right) / 2, 1.4, (front + back) / 2] as Vector }
}

export const courtNumber = (index: number) => String(index + 1).padStart(2, "0")
