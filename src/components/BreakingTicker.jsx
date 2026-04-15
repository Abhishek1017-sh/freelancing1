function BreakingTicker({ items }) {
  return (
    <section className="border-b border-[#ddd] bg-[#131313] py-2 text-white">
      <div className="container-x flex items-center gap-3 overflow-hidden">
        <span className="shrink-0 rounded bg-[#c11111] px-2 py-1 text-xs font-bold uppercase">Breaking</span>
        <div className="relative overflow-hidden">
          <div className="ticker-track gap-12 text-sm">
            {[...items, ...items].map((item, index) => (
              <span key={`${item}-${index}`} className="inline-flex items-center gap-2">
                <span className="text-[#e74a4a]">●</span>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default BreakingTicker
