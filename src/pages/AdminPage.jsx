import { useState } from 'react'

function AdminPage() {
  const [articles, setArticles] = useState([])
  const [videos, setVideos] = useState([])
  const [liveStarted, setLiveStarted] = useState(false)

  const [articleForm, setArticleForm] = useState({ title: '', image: '', content: '' })
  const [videoTitle, setVideoTitle] = useState('')

  const submitArticle = (event) => {
    event.preventDefault()

    if (!articleForm.title || !articleForm.content) {
      return
    }

    setArticles((prev) => [{ ...articleForm, id: Date.now() }, ...prev])
    setArticleForm({ title: '', image: '', content: '' })
  }

  const submitVideo = (event) => {
    event.preventDefault()

    if (!videoTitle.trim()) {
      return
    }

    setVideos((prev) => [{ id: Date.now(), title: videoTitle }, ...prev])
    setVideoTitle('')
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black md:text-4xl">Admin Upload Dashboard</h1>
        <p className="mt-1 text-sm text-[#666]">UI-only simulation for content publishing and live controls</p>
      </div>

      <section className="grid gap-6 lg:grid-cols-3">
        <article className="rounded-md border border-[#e7e7e7] p-4">
          <p className="text-xs uppercase text-[#666]">Articles Created</p>
          <p className="mt-2 text-3xl font-black">{articles.length}</p>
        </article>
        <article className="rounded-md border border-[#e7e7e7] p-4">
          <p className="text-xs uppercase text-[#666]">Videos Uploaded</p>
          <p className="mt-2 text-3xl font-black">{videos.length}</p>
        </article>
        <article className="rounded-md border border-[#e7e7e7] p-4">
          <p className="text-xs uppercase text-[#666]">Live Stream Status</p>
          <p className={`mt-2 text-2xl font-black ${liveStarted ? 'text-[#c11111]' : 'text-[#111]'}`}>
            {liveStarted ? 'LIVE NOW' : 'OFFLINE'}
          </p>
        </article>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={submitArticle} className="space-y-3 rounded-md border border-[#e6e6e6] p-4">
          <h2 className="text-xl font-black">Upload News Article</h2>
          <input
            value={articleForm.title}
            onChange={(event) => setArticleForm((prev) => ({ ...prev, title: event.target.value }))}
            type="text"
            placeholder="Article title"
            className="w-full rounded border border-[#d8d8d8] px-3 py-2 text-sm outline-none ring-[#c11111] focus:ring-2"
          />
          <input
            value={articleForm.image}
            onChange={(event) => setArticleForm((prev) => ({ ...prev, image: event.target.value }))}
            type="url"
            placeholder="Image URL"
            className="w-full rounded border border-[#d8d8d8] px-3 py-2 text-sm outline-none ring-[#c11111] focus:ring-2"
          />
          <textarea
            value={articleForm.content}
            onChange={(event) => setArticleForm((prev) => ({ ...prev, content: event.target.value }))}
            rows={5}
            placeholder="Article content"
            className="w-full rounded border border-[#d8d8d8] px-3 py-2 text-sm outline-none ring-[#c11111] focus:ring-2"
          />
          <button type="submit" className="rounded bg-[#c11111] px-4 py-2 text-sm font-semibold text-white hover:bg-[#920f0f]">
            Publish Article
          </button>
        </form>

        <div className="space-y-4 rounded-md border border-[#e6e6e6] p-4">
          <form onSubmit={submitVideo} className="space-y-3">
            <h2 className="text-xl font-black">Upload Video</h2>
            <input
              value={videoTitle}
              onChange={(event) => setVideoTitle(event.target.value)}
              type="text"
              placeholder="Video title"
              className="w-full rounded border border-[#d8d8d8] px-3 py-2 text-sm outline-none ring-[#c11111] focus:ring-2"
            />
            <button type="submit" className="rounded bg-[#111] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2a2a2a]">
              Add Video
            </button>
          </form>

          <div className="border-t border-[#ededed] pt-4">
            <h3 className="text-lg font-bold">Live Streaming Control</h3>
            <p className="mt-1 text-sm text-[#666]">Start or stop live mode simulation</p>
            <button
              type="button"
              onClick={() => setLiveStarted((prev) => !prev)}
              className={`mt-3 rounded px-4 py-2 text-sm font-semibold text-white ${
                liveStarted ? 'bg-[#444] hover:bg-[#333]' : 'bg-[#c11111] hover:bg-[#920f0f]'
              }`}
            >
              {liveStarted ? 'Stop Live Stream' : 'Start Live Stream'}
            </button>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-md border border-[#ececec] p-4">
          <h3 className="mb-3 text-lg font-black">Recently Uploaded Articles</h3>
          <ul className="space-y-2 text-sm">
            {articles.length === 0 ? <li className="text-[#777]">No uploads yet.</li> : null}
            {articles.map((item) => (
              <li key={item.id} className="rounded border border-[#efefef] p-2">
                <p className="font-semibold">{item.title}</p>
                <p className="text-xs text-[#666]">{item.content.slice(0, 70)}...</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-md border border-[#ececec] p-4">
          <h3 className="mb-3 text-lg font-black">Recently Uploaded Videos</h3>
          <ul className="space-y-2 text-sm">
            {videos.length === 0 ? <li className="text-[#777]">No videos uploaded.</li> : null}
            {videos.map((item) => (
              <li key={item.id} className="rounded border border-[#efefef] p-2 font-semibold">
                {item.title}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}

export default AdminPage
