import { liveSchedule } from '../data/newsData'

function LivePage() {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)]">
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-black md:text-4xl">Live TV</h1>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#bf1111] px-3 py-1 text-xs font-bold uppercase text-white">
            <span className="h-2 w-2 rounded-full bg-white" />
            Live Now
          </span>
        </div>

        <div className="overflow-hidden rounded-lg border border-[#e4e4e4]">
          <iframe
            title="Live TV Stream"
            src="https://www.youtube.com/embed/jfKfPfyJRdk"
            className="h-[250px] w-full md:h-[520px]"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <p className="text-sm text-[#555]">
          This is a demo embedded player representing the live TV stream area for the final platform.
        </p>
      </section>

      <aside className="space-y-4">
        <section className="news-card rounded-md p-4">
          <h2 className="mb-4 text-xl font-black">Upcoming Live Events</h2>
          <ul className="space-y-3 text-sm">
            {liveSchedule.map((event) => (
              <li key={event.id} className="rounded border border-[#ededed] p-3">
                <p className="font-semibold">{event.title}</p>
                <p className="mt-1 text-[#666]">Starts at: {event.time}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-md bg-[#131313] p-5 text-white">
          <p className="text-xs uppercase text-[#ef7d7d]">Live Update</p>
          <p className="mt-2 text-lg font-bold">Audience Poll Enabled</p>
          <p className="mt-1 text-sm text-[#dadada]">Viewers can interact with live discussions in real time.</p>
        </section>
      </aside>
    </div>
  )
}

export default LivePage
