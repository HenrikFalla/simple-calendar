import { StrapiImage } from '@/components/strapi-image'
import type { TImage } from '@/types/strapi'

export interface IMedia {
  __component: 'shared.media'
  id: number
  file?: TImage
}

export function Media({ file }: Readonly<IMedia>) {
  if (!file) return null

  return (
    <figure>
      <StrapiImage src={file.url} alt={file.alternativeText || ''} />
      {file.alternativeText && <figcaption>{file.alternativeText}</figcaption>}
    </figure>
  )
}
