// schema.org verisini sayfaya ekler. XSS'e karşı "<" karakteri kaçırılır.
export default function JsonLdScript({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}
