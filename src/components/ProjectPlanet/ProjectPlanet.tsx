
import type { CSSProperties } from 'react'
import type { Project } from '../../types/project'
import './ProjectPlanet.css'

type ProjectPlanetProps = {
  project: Project
  selected: boolean
  onSelect: () => void
}

const planetVariants = [
  'ringed',
  'ringed',
  'ringed',
  'ringed',
  'moon',
  'storm',
  'asteroids',
  'satellites',
]

function hasMoon(name: string) {
  const hash = [...name].reduce(
    (total, character) => total + character.charCodeAt(0),
    0,
  )

  return hash % 5 === 0
}

function getPlanetVariant(name: string) {
  const lowerName = name.toLowerCase()

  if (
    lowerName.includes('adaptive driving beam') ||
    lowerName.includes('ride-sharing') ||
    lowerName.includes('ride sharing')
  ) {
    return 'ringed'
  }

  const hash = [...name].reduce(
    (total, character) => total + character.charCodeAt(0),
    0,
  )

  return planetVariants[hash % planetVariants.length]
}

function getMoonStyle(name: string, planetSize: number): CSSProperties {
  const hash = [...name].reduce(
    (total, character) => total + character.charCodeAt(0),
    0,
  )

  const angles = [210, 255, 300, 150, 180, 120]
  const angle = (angles[hash % angles.length] * Math.PI) / 180
  const distance = planetSize * (0.68 + ((hash % 4) * 0.11))
  const moonSize = planetSize * (0.14 + ((hash % 5) * 0.025))
  const x = Math.cos(angle) * (distance / planetSize) * 10
  const y = Math.sin(angle) * (distance / planetSize) * 10

  return {
    '--moon-size': `clamp(5px, ${((moonSize / planetSize) * 10).toFixed(2)}vw, ${moonSize}px)`,
    '--moon-x': `clamp(-${distance}px, ${x < 0 ? '-' : ''}${Math.abs(x).toFixed(2)}vw, ${distance}px)`,
    '--moon-y': `clamp(-${distance}px, ${y < 0 ? '-' : ''}${Math.abs(y).toFixed(2)}vw, ${distance}px)`,
  } as CSSProperties
}

function ProjectPlanet({ project, selected, onSelect }: ProjectPlanetProps) {
  const position = Object.fromEntries(
    project.position.split(';').map((rule) => {
      const [key, value] = rule.split(':')
      return [key.trim(), value.trim()]
    }),
  )

  const style = {
    ...position,
    '--planet-accent': project.accent,
    '--planet-size': `${project.size}px`,
  } as CSSProperties

  const variant = getPlanetVariant(project.name)
  const moonStyle = getMoonStyle(project.name, project.size)

  return (
    <button
      className={`planet planet--${variant} ${selected ? 'selected' : ''}`}
      style={style}
      type="button"
      onClick={onSelect}
      aria-label={`Dock with ${project.name}`}
    >
      <span className="planet-surface" />

      {variant === 'ringed' && (
        <>
          <span className="planet-ring planet-ring-back" />
          <span className="planet-ring planet-ring-front" />
        </>
      )}

      {(variant === 'moon' || hasMoon(project.name)) && (
        <span className="orbiting-moon" style={moonStyle} />
      )}

      <span className="planet-tooltip">
        <small>Planet identified</small>
        <span className="planet-tooltip-name">
          {project.name.replace(/\s[-–]\sCSE\s\d+\s*$/i, '')}
        </span>
      </span>
    </button>
  )
}

export default ProjectPlanet
