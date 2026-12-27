import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

/**
 * Chapters are discovered automatically: every folder in src/chapters with an
 * index.tsx becomes a chapter whose id is the folder name. Each loads lazily,
 * so adding a chapter never slows down the others.
 */
const modules = import.meta.glob<{ default: ComponentType }>('./*/index.tsx')

export const chapterComponents: Record<string, LazyExoticComponent<ComponentType>> = Object.fromEntries(
  Object.entries(modules).map(([path, loader]) => {
    const id = path.split('/')[1]
    return [id, lazy(loader)]
  }),
)

export const hasChapter = (id: string) => id in chapterComponents
