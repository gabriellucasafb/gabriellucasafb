import { previewSlug } from '@/content/preview'

export const isPreview = previewSlug !== ''

/** Onde o site começa: "/", ou "/<previewSlug>/" na prévia. */
export const base = isPreview ? `/${previewSlug}/` : '/'

/** Endereço de uma página do site, a partir de "/projetos/digigesso/" ou "/#sobre". */
export const url = (path: string) => base + path.slice(1)
