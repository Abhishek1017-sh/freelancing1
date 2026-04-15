function Sidebar({ trendingNews, popularArticles }) {
  return (
    <aside className="space-y-6">
      <section className="news-card rounded-md p-4">
        <h3 className="mb-3 border-l-4 border-[#c11111] pl-2 text-lg font-bold">Trending</h3>
        <ul className="space-y-3 text-sm">
          {trendingNews.map((item) => (
            <li key={item} className="border-b border-[#efefef] pb-2 last:border-0">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-md border border-dashed border-[#cc2d2d] bg-[#fff7f7] p-6 text-center">
        <p className="text-xs uppercase tracking-wide text-[#a32f2f]">Advertisement</p>
        <p className="mt-2 text-lg font-bold">Your Brand Could Be Here</p>
        <p className="mt-1 text-sm text-[#666]">300 x 250 premium sidebar placement</p>
      </section>

      <section className="news-card rounded-md p-4">
        <h3 className="mb-3 border-l-4 border-[#c11111] pl-2 text-lg font-bold">Popular Reads</h3>
        <ul className="space-y-3 text-sm">
          {popularArticles.map((item, index) => (
            <li key={item} className="flex gap-3 border-b border-[#efefef] pb-2 last:border-0">
              <span className="text-sm font-bold text-[#c11111]">{String(index + 1).padStart(2, '0')}</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  )
}

export default Sidebar
