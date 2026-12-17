'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { nav, site } from '@/lib/content'

type Item = { href: string; label: string }

export default function Header({ therapy }: { therapy: Item[] }) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  // Sayfa değişince mobil menüyü kapat
  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="hd">
      <div className="w">
        <div className="bar">
          <Link className="logo" href="/">
            {site.name}
          </Link>
          <nav id="nav" aria-label="Ana menü" className={open ? 'open' : undefined} onClick={(e) => (e.target as HTMLElement).closest('a') && setOpen(false)}>
            <div className="dd">
              <Link href="/#hizmetler" className="ddt">
                Terapi <span aria-hidden="true">▾</span>
              </Link>
              <div className="ddp">
                {therapy.map((t) => (
                  <Link key={t.href} href={t.href} aria-current={pathname === t.href ? 'page' : undefined}>
                    {t.label}
                  </Link>
                ))}
              </div>
            </div>
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={pathname === n.href ? 'page' : undefined}>
                {n.label} {n.badge && <span className="new">{n.badge}</span>}
              </Link>
            ))}
          </nav>
          <a className="pill" href="#randevu">
            Randevu al
          </a>
          <button className="mb" aria-label="Menü" aria-expanded={open} aria-controls="nav" onClick={() => setOpen((o) => !o)}>
            <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round">
              <path d="M3 8h18M3 16h18" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
