// public/svg illüstrasyonları ve public/img fotoğraflarının (Unsplash) boyutları (next/image için)
const sizes: Record<string, [number, number]> = {
  // illüstrasyonlar
  '01-hero-terapi-odasi': [800, 1000],
  '02-bayram-sofrasi-sinirlar': [800, 640],
  '03-divan-podcast': [960, 600],
  '04-hakkimda-sistemik-terapi': [800, 640],
  '15-randevu-pazar-mektubu': [800, 640],
  // fotoğraflar
  aile: [1200, 960],
  bogaz: [1200, 803],
  cay: [800, 1200],
  cift: [1200, 800],
  ebeveyn: [1200, 800],
  goc: [1200, 800],
  kaygi: [1200, 800],
  mikrofon: [1200, 675],
  p1: [1200, 675],
  p2: [960, 1200],
  p3: [960, 1200],
  p4: [1200, 800],
  p5: [1200, 901],
  tukenme: [1200, 675],
  yalniz: [1200, 800],
  yas: [675, 1200],
}

export function imgSize(src: string): { width: number; height: number } {
  const key = src.split('/').pop()?.replace(/\.(svg|webp)$/, '') ?? ''
  const [width, height] = sizes[key] ?? (/^(09|1[0-4])-/.test(key) ? [800, 800] : [800, 600])
  return { width, height }
}
