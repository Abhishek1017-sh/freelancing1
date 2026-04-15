import { Link } from 'react-router-dom'

function NewsCard({ article }) {
  return (
    <article className="news-card overflow-hidden rounded-md">
      <img src={article.image} alt={article.title} className="h-44 w-full object-cover" />
      <div className="space-y-2 p-4">
        <p className="text-xs font-semibold uppercase text-[#b20f0f]">{article.category}</p>
        <h3 className="line-clamp-2 text-lg font-bold leading-snug">{article.title}</h3>
        <div className="flex items-center justify-between">
          <span className="text-xs text-[#666]">{article.time}</span>
          <Link to={`/article/${article.id}`} className="text-sm font-semibold text-[#c11111] hover:underline">
            Full Story
          </Link>
        </div>
      </div>
    </article>
  )
}

export default NewsCard
