import { Link } from 'react-router-dom'

function FeaturedCard({ item }) {
  return (
    <article className="news-card overflow-hidden rounded-md">
      <img src={item.image} alt={item.title} className="h-56 w-full object-cover" />
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between text-xs font-semibold uppercase text-[#b20f0f]">
          <span>{item.category}</span>
          <span className="text-[#666] normal-case">{item.time}</span>
        </div>
        <h2 className="text-2xl font-bold leading-tight text-[#101010]">{item.title}</h2>
        <Link
          to="/article/1"
          className="inline-flex rounded bg-[#c11111] px-4 py-2 text-sm font-semibold text-white hover:bg-[#900f0f]"
        >
          Read Story
        </Link>
      </div>
    </article>
  )
}

export default FeaturedCard
