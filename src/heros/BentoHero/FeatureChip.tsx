import {
  Calendar03Icon,
  FlowerIcon,
  HeartIcon,
  TranslateIcon,
  UserIcon,
  UserMultipleIcon,
  Video01Icon,
} from '@hugeicons/core-free-icons'

import type { FeatureChipBlock } from '@/payload-types'

import { FactItem } from './FactItem'

type Props = Omit<FeatureChipBlock, 'blockType' | 'id' | 'blockName'> & { index: number; className?: string }

const icons = {
  flower: FlowerIcon,
  heart: HeartIcon,
  language: TranslateIcon,
  calendar: Calendar03Icon,
  online: Video01Icon,
  person: UserIcon,
  people: UserMultipleIcon,
}

export function FeatureChip({ icon, title, text, index, className }: Props) {
  return <FactItem index={index} icon={icons[icon]} title={title} text={text} className={className} />
}
