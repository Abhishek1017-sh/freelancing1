import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import FeaturedCard from '../components/FeaturedCard'
import NewsCard from '../components/NewsCard'
import Sidebar from '../components/Sidebar'
import {
  latestArticles,
  popularArticles,
  topHeadlines,
  trendingNews,
} from '../data/newsData'

function HomePage() {
  const location = useLocation()

  const filteredArticles = useMemo(() => {
    const params = new URLSearchParams(location.search)
    const category = params.get('category')
    const q = params.get('q')?.toLowerCase().trim()

    return latestArticles.filter((item) => {
      const categoryMatch = !category || category === 'Home' || item.category === category
      const queryMatch = !q || item.title.toLowerCase().includes(q)
      return categoryMatch && queryMatch
    })
  }, [location.search])

  return (
    <div className="space-y-10">
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-3xl font-black tracking-tight text-[#111] md:text-4xl">Top Headlines</h1>
          <p className="text-sm text-[#666]">Updated every 15 minutes</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {topHeadlines.map((headline) => (
            <FeaturedCard key={headline.id} item={headline} />
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)]">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-black">Latest News</h2>
            <p className="text-sm text-[#666]">Filter by categories from top menu</p>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="rounded-md border border-dashed border-[#d8d8d8] p-10 text-center text-[#666]">
              No articles found for this filter.
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {filteredArticles.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          )}
        </div>

        <Sidebar trendingNews={trendingNews} popularArticles={popularArticles} />
      </section>
    </div>
  )
}

export default HomePage
