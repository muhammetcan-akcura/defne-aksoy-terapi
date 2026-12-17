import { site } from '@/lib/content'
import BookingForm from './BookingForm'

// Her sayfanın sonunda yer alan randevu bölümü (#randevu).
export default function BookingSection() {
  return (
    <section className="book" id="randevu">
      <div className="w">
        <div>
          <h2>İlk adım: 15 dakikalık ücretsiz ön görüşme</h2>
          <p className="lead">
            Formu doldurun, iki iş günü içinde sizi arayalım. Ön görüşmede beklentilerinizi dinler, birlikte çalışmanın size uygun olup olmadığına beraber karar veririz.
          </p>
          <ul className="facts">
            <li>
              Adres
              <span>
                {site.address.street}, {site.address.district}
              </span>
            </li>
            <li>
              Telefon
              <span>
                <a href={`tel:${site.phoneIntl}`}>{site.phone}</a>
              </span>
            </li>
            {site.hours.map((h) => (
              <li key={h.label}>
                {h.label}
                <span>{h.value}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <BookingForm />
        </div>
      </div>
    </section>
  )
}
