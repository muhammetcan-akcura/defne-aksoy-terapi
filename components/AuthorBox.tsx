import Link from 'next/link'
import { site } from '@/lib/content'

// E-E-A-T: her içerik sayfasında yazarın unvanı ve Hakkımda sayfasına link.
export default function AuthorBox({ updated }: { updated?: string }) {
  return (
    <aside className="author" aria-label="Yazar">
      <span className="av" aria-hidden="true">
        {site.name.charAt(0)}
      </span>
      <div>
        <b>
          <Link href="/hakkimda">{site.name}</Link>, {site.jobTitle}
        </b>
        <p>Klinik psikoloji yüksek lisansı. Bireyler, çiftler ve ailelerle 10 yılı aşkın klinik deneyim. Sistemik aile terapisi ve duygu odaklı çift terapisi eğitimli.</p>
        {updated && <small>Son güncelleme: {updated}</small>}
      </div>
    </aside>
  )
}
