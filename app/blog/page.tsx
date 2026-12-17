import Breadcrumbs from '@/components/Breadcrumbs'
import PostCards from '@/components/PostCards'
import { clusters, posts } from '@/lib/blog'
import { pageMeta } from '@/lib/routes'

export const metadata = pageMeta({
  title: 'Blog: Kaygı, İlişkiler, Aile ve Terapi Üzerine Yazılar',
  description: 'Klinik psikolog Defne Aksoy’dan kaygı, panik atak, çift ilişkileri, ebeveynlik, deprem kaygısı ve terapiye başlamak üzerine yazılar.',
  path: '/blog',
})

export default function Page() {
  const groups = Object.entries(clusters)
    .map(([k, name]) => ({ k, name, items: posts.filter((p) => p.cluster === k).sort((a, b) => b.date.localeCompare(a.date)) }))
    .filter((g) => g.items.length)
  return (
    <>
      <Breadcrumbs items={[{ name: 'Blog', path: '/blog' }]} />
      <section className="phero short">
        <div className="w">
          <div>
            <h1>Blog</h1>
            <p className="lead">Terapi odasında en sık karşılaştığım sorular üzerine yazılar. Yazılar bilgilendirme amaçlıdır ve tanı koymaz.</p>
          </div>
        </div>
      </section>
      <div className="w">
        {groups.map((g) => (
          <PostCards key={g.k} items={g.items} heading={g.name} />
        ))}
      </div>
    </>
  )
}
