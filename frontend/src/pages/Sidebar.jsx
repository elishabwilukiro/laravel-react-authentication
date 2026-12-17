import { Link } from "react-router"

const Sidebar = () => {
  return (
    <>
      <aside className="flex flex-col w-64 bg-[#5841d8] text-white shrink-0 justify-between p-4">
        <div>
          <div className="px-4 py-5">
            <h1 className="text-xl font-bold tracking-wide">Dashboard</h1>
          </div>

          <hr className=" mb-5" />
          
          <nav className="mt-4 space-y-1">
            <Link to={`profile`} className="flex items-center px-4 py-3 text-sm font-medium rounded-lg bg-white/10 transition-colors">
              Profile
            </Link>
            <Link to={`logout`} className="flex items-center px-4 py-3 text-sm font-medium rounded-lg hover:bg-white/5 transition-colors text-white/80 hover:text-white">
              Logout
            </Link>
          </nav>

        </div>          
          <div className="flex items-center gap-3 p-3 bg-white/10 rounded-xl">
            <div className="w-10 h-10 bg-white/20 rounded-full shrink-0"></div>
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate">John Doe</p>
              <p className="text-xs text-white/70 truncate">john@example.com</p>
            </div>
          </div>          
      </aside>

    </>
  )
}

export default Sidebar
