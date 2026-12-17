import type { Section } from '@/lib/services'
import Rich from './Rich'

export default function Sections({ items }: { items: Section[] }) {
  return (
    <>
      {items.map((s) => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          {s.p?.map((p) => (
            <p key={p}>
              <Rich text={p} />
            </p>
          ))}
          {s.ul && (
            <ul>
              {s.ul.map((li) => (
                <li key={li}>
                  <Rich text={li} />
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </>
  )
}
