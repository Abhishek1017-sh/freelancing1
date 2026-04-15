import { useMemo, useState } from 'react'
import VideoCard from '../components/VideoCard'
import { videos } from '../data/newsData'

function VideosPage() {
  const [uploadedVideos, setUploadedVideos] = useState([])

  const combinedVideos = useMemo(() => [...uploadedVideos, ...videos], [uploadedVideos])

  const onUpload = (event) => {
    const file = event.target.files?.[0]
    if (!file) {
      return
    }

    const preview = URL.createObjectURL(file)

    setUploadedVideos((previous) => [
      {
        id: `up-${Date.now()}`,
        title: file.name.replace(/\.[^/.]+$/, ''),
        thumbnail: '',
        duration: 'User Upload',
        category: 'Recorded',
        sourceUrl: preview,
      },
      ...previous,
    ])
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black md:text-4xl">Video Gallery</h1>
          <p className="mt-1 text-sm text-[#666]">Latest clips, reports, and uploaded recorded videos</p>
        </div>
        <label className="inline-flex cursor-pointer items-center rounded-md bg-[#c11111] px-4 py-2 text-sm font-semibold text-white hover:bg-[#8e0d0d]">
          Upload Recorded Video
          <input type="file" accept="video/*" className="hidden" onChange={onUpload} />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {combinedVideos.map((video) => (
          <VideoCard key={video.id} video={video} sourceUrl={video.sourceUrl} />
        ))}
      </div>
    </div>
  )
}

export default VideosPage
