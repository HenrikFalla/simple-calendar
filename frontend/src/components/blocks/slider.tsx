import { StrapiImage } from '@/components/strapi-image'
import type { TImage } from '@/types/strapi'

export interface ISlider {
  __component: 'shared.slider'
  id: number
  files?: Array<TImage>
}

export function Slider({ files }: Readonly<ISlider>) {
  if (!files || files.length === 0) return null

  return (
    <div>
      <div>
        {files.map((file, index) => (
          <figure key={file.id || index}>
            <StrapiImage src={file.url} alt={file.alternativeText || ''} />
          </figure>
        ))}
      </div>
    </div>
  )
}
