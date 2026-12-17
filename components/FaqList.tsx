import type { Faq } from '@/lib/services'
import JsonLdScript from './JsonLdScript'
import Rich from './Rich'

const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '')

export default function FaqList({ faqs, title = 'Sık sorulan sorular' }: { faqs: Faq[]; title?: string }) {
  if (!faqs.length) return null
  return (
    <section className="faq" aria-labelledby="sss">
      <h2 id="sss">{title}</h2>
      {faqs.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>
            <Rich text={f.a} />
          </p>
        </details>
      ))}
      <JsonLdScript
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })),
        }}
      />
    </section>
  )
}
