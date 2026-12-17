'use client'

import { useEffect, useRef, useState } from 'react'
import { topicOptions } from '@/lib/booking'

const MODES = ['Yüz yüze', 'Online', 'Fark etmez']
const TIMES = ['Hafta içi gündüz', 'Hafta içi akşam', 'Cumartesi']

export default function BookingForm() {
  const [topic, setTopic] = useState(topicOptions[0])
  const [mode, setMode] = useState(MODES[0])
  const [time, setTime] = useState(TIMES[0])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [note, setNote] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState<null | { first: string; text: string }>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)

  // Sayfadaki "Randevu al" bağlantıları (data-topic) konuyu forma taşır.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>('[data-topic]')
      if (a?.dataset.topic && topicOptions.includes(a.dataset.topic)) setTopic(a.dataset.topic)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const n = name.trim()
    if (!n) {
      setError('Lütfen adınızı ve soyadınızı yazın.')
      nameRef.current?.focus()
      return
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Lütfen geçerli bir telefon numarası girin.')
      phoneRef.current?.focus()
      return
    }
    setError('')
    // Gerçek kullanımda burada bir API route'a ya da form servisine gönderim yapılır.
    setDone({
      first: n.split(' ')[0],
      text: `“${topic}” konusunda ön görüşme talebiniz alındı (${mode.toLocaleLowerCase('tr')}, ${time.toLocaleLowerCase('tr')}). İki iş günü içinde sizi arayacağız. Demo sayfadır, talep gönderilmemiştir.`,
    })
    setName('')
    setPhone('')
    setNote('')
  }

  if (done)
    return (
      <div className="ok on" role="status">
        <h3>Teşekkürler, {done.first}.</h3>
        <p>{done.text}</p>
        <button className="pill ol" type="button" onClick={() => setDone(null)}>
          Yeni talep
        </button>
      </div>
    )

  return (
    <form onSubmit={submit} noValidate>
      <div className="two">
        <label>
          Ad soyad
          <input ref={nameRef} name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          Telefon
          <input ref={phoneRef} name="tel" type="tel" inputMode="tel" autoComplete="tel" placeholder="05xx xxx xx xx" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </label>
      </div>
      <label>
        Konu
        <select value={topic} onChange={(e) => setTopic(e.target.value)}>
          {topicOptions.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <div>
        <span className="chips-label">Görüşme şekli</span>
        <div className="chips" role="group" aria-label="Görüşme şekli">
          {MODES.map((m) => (
            <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}>
              {m}
            </button>
          ))}
        </div>
      </div>
      <label>
        Size uygun zaman
        <select value={time} onChange={(e) => setTime(e.target.value)}>
          {TIMES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label>
        Eklemek istediğiniz bir not (isteğe bağlı)
        <textarea placeholder="Paylaşmak istemezseniz boş bırakabilirsiniz" value={note} onChange={(e) => setNote(e.target.value)} />
      </label>
      <p className="err" role="alert">
        {error}
      </p>
      <button className="pill" type="submit">
        Ön görüşme talep et
      </button>
      <p className="note">Bilgileriniz yalnızca sizinle iletişim için kullanılır ve KVKK kapsamında korunur.</p>
    </form>
  )
}
