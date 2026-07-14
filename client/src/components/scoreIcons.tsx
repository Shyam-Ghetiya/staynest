import type { ReactElement } from 'react'
import { FeatureIcon } from './featureIcons'

export function categoryIcon(name: string): ReactElement {
  // Map 'checkin' key to 'check' which featureIcons expects
  const mappedName = name === 'checkin' ? 'check' : name
  return <FeatureIcon name={mappedName} size={26} /> as unknown as ReactElement
}
