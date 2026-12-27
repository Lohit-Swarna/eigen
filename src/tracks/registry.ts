import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

/** Track lessons are discovered from src/tracks/<track>/<lesson>.tsx. */
const modules = import.meta.glob<{ default: ComponentType }>('./*/*.tsx')

export const trackComponents: Record<string, LazyExoticComponent<ComponentType>> = Object.fromEntries(
  Object.entries(modules).map(([path, loader]) => {
    const [, track, file] = path.split('/')
    return [`${track}/${file.replace(/\.tsx$/, '')}`, lazy(loader)]
  }),
)
