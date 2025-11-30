import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar, Clock, Tag, ArrowRight, Phone } from 'lucide-react'
import { getArticleBySlug, getAllArticles } from '@/lib/blog-data'
import { Metadata } from 'next'
import ShareButtons from '@/components/ShareButtons'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const articles = getAllArticles()
  return articles.map((article) => ({
    slug: article.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  
  if (!article) {
    return {
      title: 'Article non trouvé | Podo2Care',
    }
  }
  
  return {
    title: `${article.title} | Podo2Care`,
    description: article.excerpt,
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  
  if (!article) {
    notFound()
  }

  const allArticles = getAllArticles()
  const currentIndex = allArticles.findIndex(a => a.slug === slug)
  const relatedArticles = allArticles
    .filter(a => a.slug !== slug && a.category === article.category)
    .slice(0, 3)

  const articleUrl = `https://podo2care.be/blog/${slug}`

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Image */}
      <section className="pt-24 relative">
        <div className="w-full h-[300px] sm:h-[400px] lg:h-[500px] relative overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={article.imageUrl} 
            alt={article.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          
          {/* Back link */}
          <div className="absolute top-6 left-0 right-0">
            <div className="container-main">
              <Link 
                href="/blog" 
                className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full"
              >
                <ArrowLeft className="w-4 h-4" />
                Retour aux articles
              </Link>
            </div>
          </div>
          
          {/* Title overlay */}
          <div className="absolute bottom-0 left-0 right-0 pb-8 pt-16 bg-gradient-to-t from-black/80 to-transparent">
            <div className="container-main">
              {/* Meta */}
              <div className="flex flex-wrap items-center gap-3 text-sm text-white/80 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full font-medium">
                  <Tag className="w-3.5 h-3.5" />
                  {article.category}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {new Date(article.date).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {article.readTime} de lecture
                </span>
              </div>

              {/* Title */}
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-semibold text-white leading-tight max-w-4xl">
                {article.title}
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 lg:py-16">
        <div className="container-main">
          <div className="max-w-3xl mx-auto">
            {/* Excerpt */}
            <p className="text-xl text-forest/70 leading-relaxed mb-10 pb-10 border-b border-sage-100">
              {article.excerpt}
            </p>

            {/* Main content */}
            <article className="prose prose-lg prose-forest max-w-none
              prose-headings:font-display prose-headings:text-forest
              prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-5 prose-h2:pb-3 prose-h2:border-b prose-h2:border-sage-100
              prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-4
              prose-p:text-forest/75 prose-p:leading-relaxed prose-p:mb-5
              prose-li:text-forest/75 prose-li:mb-2
              prose-strong:text-forest prose-strong:font-semibold
              prose-a:text-sage-600 prose-a:no-underline hover:prose-a:underline
              prose-blockquote:border-sage-500 prose-blockquote:bg-sage-50 prose-blockquote:py-1 prose-blockquote:px-4 prose-blockquote:rounded-r-lg prose-blockquote:not-italic
              prose-code:text-sage-700 prose-code:bg-sage-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
              prose-table:border-collapse
              prose-th:bg-sage-100 prose-th:p-3 prose-th:text-left prose-th:font-semibold
              prose-td:p-3 prose-td:border-t prose-td:border-sage-200
            ">
              <div dangerouslySetInnerHTML={{ __html: formatContent(article.content) }} />
            </article>

            {/* CTA RDV */}
            <div className="mt-16 p-8 bg-gradient-to-br from-sage-50 to-sage-100/50 rounded-3xl border border-sage-200">
              <div className="text-center">
                <h3 className="font-display text-2xl font-semibold text-forest mb-3">
                  Vous avez des questions ?
                </h3>
                <p className="text-forest/70 mb-6 max-w-md mx-auto">
                  Prenez rendez-vous avec notre cabinet pour un bilan personnalisé et des conseils adaptés à votre situation.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link 
                    href="/#contact"
                    className="btn-primary"
                  >
                    Prendre rendez-vous
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                  <a 
                    href="tel:+32471996947"
                    className="btn-secondary inline-flex items-center justify-center"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    +32 471 99 69 47
                  </a>
                </div>
              </div>
            </div>

            {/* Share */}
            <div className="mt-12 pt-8 border-t border-sage-100">
              <ShareButtons title={article.title} url={articleUrl} />
            </div>
          </div>
        </div>
      </section>

      {/* Related articles */}
      {relatedArticles.length > 0 && (
        <section className="py-16 bg-cream">
          <div className="container-main">
            <h2 className="font-display text-2xl font-semibold text-forest mb-8 text-center">
              Articles similaires
            </h2>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {relatedArticles.map((relatedArticle) => (
                <Link 
                  key={relatedArticle.slug}
                  href={`/blog/${relatedArticle.slug}`}
                  className="group"
                >
                  <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all h-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={relatedArticle.imageUrl} 
                      alt={relatedArticle.title}
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="p-5">
                      <span className="inline-block px-2 py-1 bg-sage-100 text-sage-700 rounded text-xs font-medium mb-3">
                        {relatedArticle.category}
                      </span>
                      <h3 className="font-display font-semibold text-forest group-hover:text-sage-600 transition-colors line-clamp-2">
                        {relatedArticle.title}
                      </h3>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Navigation */}
      <section className="py-12">
        <div className="container-main">
          <div className="flex justify-between items-center max-w-3xl mx-auto">
            {currentIndex < allArticles.length - 1 ? (
              <Link 
                href={`/blog/${allArticles[currentIndex + 1].slug}`}
                className="flex items-center gap-2 text-forest/70 hover:text-sage-600 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Article précédent
              </Link>
            ) : <div />}
            
            {currentIndex > 0 ? (
              <Link 
                href={`/blog/${allArticles[currentIndex - 1].slug}`}
                className="flex items-center gap-2 text-forest/70 hover:text-sage-600 transition-colors"
              >
                Article suivant
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : <div />}
          </div>
        </div>
      </section>
    </main>
  )
}

function formatContent(content: string): string {
  // Simple markdown-like formatting
  return content
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>')
    .replace(/^(\d+)\. (.+)$/gm, '<li>$2</li>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/^\|(.+)\|$/gm, (match, content) => {
      const cells = content.split('|').map((cell: string) => cell.trim())
      return `<tr>${cells.map((cell: string) => `<td>${cell}</td>`).join('')}</tr>`
    })
    .replace(/(<tr>.*<\/tr>\n?)+/g, '<table><tbody>$&</tbody></table>')
    .replace(/❌/g, '<span class="text-red-500">❌</span>')
    .replace(/⚠️/g, '<span class="text-amber-500">⚠️</span>')
}
