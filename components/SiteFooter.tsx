import Link from 'next/link'
import { site } from '@/lib/content'
import { locations } from '@/lib/locations'
import { servicePath, topServices } from '@/lib/services'

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.mapsQuery)}`

export default function SiteFooter() {
  return (
    <footer>
      <div className="w">
        <div className="fg">
          <div>
            <Link className="logo" href="/">
              {site.name}
            </Link>
            <p className="about-text">Klinik psikolog. Bireysel, çift ve aile terapisi; Beylikdüzü ve online.</p>
            <p className="about-text">
              Hizmet bölgeleri: Beylikdüzü,{' '}
              {locations.map((l, i) => (
                <span key={l.slug}>
                  <Link href={`/${l.slug}`}>{l.district}</Link>
                  {i < locations.length - 1 ? ', ' : ''}
                </span>
              ))}{' '}
              ve online.
            </p>
          </div>
          <div>
            <h4>Terapi</h4>
            <ul>
              {topServices.map((s) => (
                <li key={s.slug}>
                  <Link href={servicePath(s)}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Keşfet</h4>
            <ul>
              <li><Link href="/ucretler">Ücretler</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/hakkimda">Hakkımda</Link></li>
              <li><Link href="/#atolye">Atölyeler</Link></li>
              <li><Link href="/#divan">Divan podcast</Link></li>
              <li><Link href="/#mektup">Pazar Mektubu</Link></li>
            </ul>
          </div>
          <div>
            <h4>İletişim</h4>
            <ul>
              <li><a href="#randevu">Randevu al</a></li>
              <li><a href={`tel:${site.phoneIntl}`}>{site.phone}</a></li>
              <li><a href={mapsUrl} target="_blank" rel="noopener noreferrer">{site.address.street.replace(' Mah.', '')}, {site.address.district}</a></li>
              <li><Link href="/#ulasim">Ulaşım</Link></li>
            </ul>
          </div>
        </div>
        <p className="warn">Kendinize ya da bir başkasına zarar verme düşünceniz varsa hemen 112 Acil Çağrı Merkezi’ni arayın. Bu site tıbbi tanı veya tedavi yerine geçmez.</p>
        <div className="legal">
          <span>© {new Date().getFullYear()} {site.name} · KVKK aydınlatma metni · Çerez politikası</span>
          <span>Demo tasarım: kişi, podcast, atölye, adres ve ücretler örnektir. Fotoğraflar: Unsplash.</span>
        </div>
      </div>
    </footer>
  )
}
