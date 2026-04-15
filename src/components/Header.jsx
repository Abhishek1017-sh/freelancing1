import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { categories } from '../data/newsData'

const routeByCategory = {
  Videos: '/videos',
  'Live TV': '/live-tv',
}

function Header() {
  const [searchValue, setSearchValue] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const activeCategory = new URLSearchParams(location.search).get('category') || 'Home'

  const onSearch = (event) => {
    event.preventDefault()
    const params = new URLSearchParams(location.search)

    if (searchValue.trim()) {
      params.set('q', searchValue.trim())
    } else {
      params.delete('q')
    }

    navigate({ pathname: '/', search: params.toString() })
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#d9d9d9] bg-white/95 backdrop-blur-sm">
      <div className="container-x py-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <NavLink to="/" className="text-3xl font-extrabold tracking-tight text-[#b10f0f]">
            PROTOTYPE 24
          </NavLink>
          <form onSubmit={onSearch} className="flex w-full max-w-md items-center gap-2 md:w-auto">
            <input
              type="text"
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="Search news..."
              className="w-full rounded-md border border-[#d6d6d6] px-3 py-2 text-sm outline-none ring-[#c11111] focus:ring-2"
            />
            <button
              type="submit"
              className="rounded-md bg-[#111] px-4 py-2 text-sm font-medium text-white hover:bg-[#2a2a2a]"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      <nav className="border-t border-[#ececec] bg-white">
        <div className="container-x overflow-x-auto">
          <ul className="flex min-w-max items-center gap-6 py-3 text-sm font-semibold text-[#242424]">
            {categories.map((category) => {
              const to = routeByCategory[category] ?? '/'
              const categoryQuery = category === 'Home' ? '' : `?category=${encodeURIComponent(category)}`
              const isCategoryRoute = Boolean(routeByCategory[category])
              const isActive = isCategoryRoute
                ? location.pathname === to
                : location.pathname === '/' && activeCategory === category

              return (
                <li key={category}>
                  <Link
                    to={`${to}${to === '/' ? categoryQuery : ''}`}
                    className={`border-b-2 pb-1 transition ${
                      isActive ? 'border-[#c11111] text-[#c11111]' : 'border-transparent hover:text-[#c11111]'
                    }`}
                  >
                    {category}
                  </Link>
                </li>
              )
            })}
            <li className="ml-2">
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `rounded px-2 py-1 text-xs ${isActive ? 'bg-[#c11111] text-white' : 'bg-[#f2f2f2] hover:bg-[#e6e6e6]'}`
                }
              >
                Admin
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}

export default Header
