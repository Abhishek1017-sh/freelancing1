function VideoCard({ video, sourceUrl }) {
  return (
    <article className="news-card overflow-hidden rounded-md">
      <div className="relative">
        {sourceUrl ? (
          <video src={sourceUrl} controls className="h-48 w-full bg-black object-cover" />
        ) : (
          <img src={video.thumbnail} alt={video.title} className="h-48 w-full object-cover" />
        )}
        {!sourceUrl && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/35">
            <span className="rounded-full border border-white/60 bg-white/20 px-5 py-2 text-sm font-bold text-white backdrop-blur-sm">
              ▶ Play
            </span>
          </div>
        )}
      </div>
      <div className="space-y-2 p-4">
        <p className="text-xs font-semibold uppercase text-[#b20f0f]">{video.category}</p>
        <h3 className="text-lg font-bold leading-snug">{video.title}</h3>
        <span className="text-xs text-[#666]">Duration: {video.duration}</span>
      </div>
    </article>
  )
}

export default VideoCard
