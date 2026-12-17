'use client'

import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')

  return (
    <>
      <form
        className="row"
        noValidate
        onSubmit={(e) => {
          e.preventDefault()
          if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
            setMsg('Lütfen geçerli bir e-posta adresi yazın.')
            return
          }
          setMsg('Teşekkürler! İlk mektup bu pazar gelecek. (Demo: kayıt yapılmadı.)')
          setEmail('')
        }}
      >
        <input type="email" autoComplete="email" placeholder="E-posta adresiniz" aria-label="E-posta adresiniz" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button className="pill" type="submit">
          Abone ol
        </button>
      </form>
      <p className="msg" role="status">
        {msg}
      </p>
    </>
  )
}
