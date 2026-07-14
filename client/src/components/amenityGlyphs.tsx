import type { ReactElement } from 'react'
import { FeatureIcon } from './featureIcons'

export function amenityIcon(label: string): ReactElement {
  return <FeatureIcon name={label} size={24} /> as unknown as ReactElement
}
