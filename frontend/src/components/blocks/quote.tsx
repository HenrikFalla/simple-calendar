export interface IQuote {
  __component: 'shared.quote'
  id: number
  body: string
  title?: string
}

export function Quote({ body, title }: Readonly<IQuote>) {
  return (
    <blockquote>
      <p>{body}</p>
      {title && <cite>— {title}</cite>}
    </blockquote>
  )
}
