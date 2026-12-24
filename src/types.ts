import type { ElementType, ReactNode } from 'react'

export type Category =
  | 'Text' | 'Buttons' | 'Lists' | 'Menu' | 'Galleries' | 'Objects'
  | 'Cards' | 'Backgrounds' | 'Animations' | 'Effects' | 'Navigation'
  | 'Input' | 'Tabs' | '3D'

export interface PropDef {
  name: string
  type: string
  default?: string
  description: string
}

export interface ComponentEntry {
  id?: string
  previewProps?: Record<string, unknown>
  slug: string
  name: string
  category: Category
  description: string
  tagline: string
  preview: ElementType<any>
  sourcePath?: string
  previewBackground?: 'grid' | 'dot' | 'plain' | 'dark'
  previewFill?: boolean
  code?: string
  installCommand: string
  dependencies: string[]
  usage?: string
  props: PropDef[]
  new?: boolean
}

export interface CategoryMeta {
  id: Category
  label: string
  description: string
  icon: ReactNode
}
