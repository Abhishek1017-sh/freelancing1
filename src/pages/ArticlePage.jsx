import { Link, useParams } from 'react-router-dom'
import NewsCard from '../components/NewsCard'
import { articleContent, latestArticles } from '../data/newsData'

function ArticlePage() {
  const { id } = useParams()
  const article = latestArticles.find((item) => item.id === id) ?? articleContent
  const relatedNews = latestArticles.filter((item) => item.id !== id).slice(0, 3)

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <article className="space-y-6">
        <p className="text-sm font-semibold uppercase text-[#ba1515]">{article.category ?? 'National'}</p>
        <h1 className="text-3xl font-black leading-tight md:text-5xl">{articleContent.title}</h1>
        <img src={articleContent.image} alt={articleContent.title} className="h-[280px] w-full rounded-lg object-cover md:h-[500px]" />

        <div className="flex flex-wrap items-center gap-3 border-y border-[#ececec] py-3 text-sm text-[#4f4f4f]">
          <span className="font-semibold text-[#111]">By {articleContent.author}</span>
          <span>•</span>
          <span>{articleContent.date}</span>
          <span>•</span>
          <span>{articleContent.readingTime}</span>
        </div>

        <div className="flex flex-wrap gap-2">
          <button className="rounded bg-[#1877f2] px-4 py-2 text-sm font-semibold text-white">Share Facebook</button>
          <button className="rounded bg-[#1da1f2] px-4 py-2 text-sm font-semibold text-white">Share X</button>
          <button className="rounded bg-[#25d366] px-4 py-2 text-sm font-semibold text-white">Share WhatsApp</button>
        </div>

        <div className="article-copy">
          {articleContent.content.slice(0, 2).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <h2>What Authorities Said</h2>
          {articleContent.content.slice(2, 4).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <h2>What Happens Next</h2>
          <p>{articleContent.content[4]}</p>
        </div>
      </article>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black">Related News</h2>
          <Link to="/" className="text-sm font-semibold text-[#c11111] hover:underline">
            Back to homepage
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {relatedNews.map((item) => (
            <NewsCard key={item.id} article={item} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default ArticlePage
